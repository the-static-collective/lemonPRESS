#!/usr/bin/env node
// MANGALIZE 006 / Living Library. Offline candidate planner; no provider calls.
// Usage: node tools/living_library.mjs selftest
//        node tools/living_library.mjs plan inventory.json story.json candidate.json
// inventory: [{id,tags,review,rights,sha256,status}]; story: {title,source,beats:[{id,anchor,action,tags,meter}]}
// Keep real inventory and manuscripts outside public Git. Do not infer rights from a file locator.
// Output is a draft for FASTTRANCH review, not a Manga Press admission or Blender input.
import {readFileSync,writeFileSync} from "node:fs";
function compile(inventory, story, limit=3) {
  if (!Array.isArray(inventory)||!Array.isArray(story.beats)||!story.source||!story.title) throw Error("inventory, source, title and beats required");
  if (!Number.isInteger(limit)||limit<0||limit>3) throw Error("generation request limit 0..3");
  const ids=new Set(), beats=new Set();
  for(const a of inventory){if(!a.id||ids.has(a.id))throw Error("missing/duplicate asset id");ids.add(a.id);if(!Array.isArray(a.tags)||!a.tags.every(x=>typeof x==="string"))throw Error("explicit tags required");}
  const rows=story.beats.map(b=>{
    if(!b.id||beats.has(b.id)||!b.anchor||!b.action||!Array.isArray(b.tags)||!b.tags.length||!b.tags.every(x=>typeof x==="string"))throw Error("unique beat, source anchor, action and tags required");beats.add(b.id);
    const ranked=inventory.map(a=>({a,score:new Set(b.tags.filter(t=>a.tags.includes(t))).size})).filter(x=>x.score>0).sort((x,y)=>y.score-x.score||(x.a.id<y.a.id?-1:x.a.id>y.a.id?1:0));
    const exact=ranked.filter(x=>x.score===new Set(b.tags).size);
    const ready=exact.filter(({a})=>a.review==="verified"&&a.rights==="reuse-approved"&&a.sha256&&/^[a-f0-9]{64}$/.test(a.sha256)&&a.status!=="reserve");
    const review=ranked.filter(({a})=>a.status!=="reserve"&&a.rights!=="denied").slice(0,5);
    return {beat:b.id,anchor:b.anchor,action:b.action,tags:b.tags,meter:b.meter||"unspecified",state:ready.length?"REUSE_CANDIDATE":review.length?"REVIEW_DONOR":"MISSING_ART",selected:ready.length?{id:ready[0].a.id,sha256:ready[0].a.sha256}:null,review:review.map(({a,score})=>({id:a.id,score,review:a.review||"unknown",rights:a.rights||"unknown"}))};
  });
  const missing=rows.filter(r=>r.state==="MISSING_ART");
  return {schema:"lemonpress/living-library-candidate/v0",title:story.title,source:story.source,inventoryCount:inventory.length,status:"DRAFT",beats:rows,missingArt:missing.slice(0,limit).map(r=>({beat:r.beat,prompt:r.action,reason:"no non-reserve donor matched declared tags"})),deferredMissing:missing.slice(limit).map(r=>r.beat),reviewRequired:rows.filter(r=>r.state==="REVIEW_DONOR").map(r=>r.beat),authority:{edition:false,publication:false,generation:false},limitations:["Tag matches are not visual or narrative proof.","No source image is downloaded, edited or rendered.","Source and rights claims are declared, not authenticated."]};
}
function selftest(){
 const a=[{id:"a",tags:["chair","vacancy"],review:"verified",rights:"reuse-approved",sha256:"a".repeat(64)},{id:"b",tags:["chair"],rights:"unknown"},{id:"r",tags:["exit"],status:"reserve",rights:"reuse-approved",review:"verified",sha256:"b".repeat(64)}];
 const story={title:"Fixture",source:"synthetic",beats:[{id:"1",anchor:"1",action:"Show a vacant chair",tags:["chair","vacancy"]},{id:"2",anchor:"2",action:"A room",tags:["chair","room"]},{id:"3",anchor:"3",action:"Exit",tags:["exit"]},...["4","5","6"].map(id=>({id,anchor:id,action:"New",tags:["not found"]}))]};
 const x=compile(a,story), assert=(v,m)=>{if(!v)throw Error(m)};
 assert(x.beats[0].selected.id==="a","exact reviewed reuse");
 assert(x.beats[1].state==="REVIEW_DONOR"&&x.beats[1].selected===null,"partial match held");
 assert(x.beats[2].state==="MISSING_ART","reserve not consumed");
 assert(x.missingArt.length===3&&x.deferredMissing.length===1,"budget");
 assert(!x.authority.publication&&!x.authority.generation,"authority");
 assert(JSON.stringify(x)===JSON.stringify(compile([...a].reverse(),story)),"deterministic");
 let refused=false;try{compile([a[0],a[0]],story)}catch{refused=true}assert(refused,"duplicate refused");
 return "7 checks passed";
}
export {compile};
const [cmd,inventory,story,out]=process.argv.slice(2);
if(cmd==="selftest") console.log(selftest());
else if(cmd==="plan"&&inventory&&story&&out){
 const result=compile(JSON.parse(readFileSync(inventory,"utf8")),JSON.parse(readFileSync(story,"utf8")));
 const body=JSON.stringify(result,null,2)+"\n";
 try{writeFileSync(out,body,{flag:"wx"});}catch(e){if(e.code!=="EEXIST"||readFileSync(out,"utf8")!==body)throw e;}
 console.log(JSON.stringify({status:result.status,beats:result.beats.length,missing:result.missingArt.length,review:result.reviewRequired.length}));
}else if(cmd){console.error("Use selftest or plan INVENTORY STORY OUTPUT");process.exitCode=2;}
