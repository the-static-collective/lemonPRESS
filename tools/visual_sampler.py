"""Exact local image sampling; inspection candidates, not publication rights.
Usage: python visual_sampler.py recipe.json SOURCE_DIR OUTPUT_DIR
Requires Pillow. The source tree is read-only; output is create-only.
"""
import hashlib, io, json, re, sys
from pathlib import Path
from PIL import Image

def sha(data): return hashlib.sha256(data).hexdigest()
def save_new(path, data):
    if path.exists():
        if path.read_bytes() != data: raise ValueError(f'conflicting output: {path}')
    else:
        with path.open('xb') as f: f.write(data)

def sample(recipe, source_dir, output_dir):
    src, out = Path(source_dir).resolve(), Path(output_dir).resolve()
    if src == out or src in out.parents: raise ValueError('output must be outside source tree')
    seen, records, pending = set(), [], []
    for row in recipe['samples']:
        key, name = row['id'], row['file']
        if not re.fullmatch(r'[a-z0-9-]+', key) or key in seen: raise ValueError('invalid or duplicate sample id')
        if Path(name).name != name: raise ValueError('source must be a direct filename')
        seen.add(key)
        p = (src/name).resolve()
        if p.parent != src: raise ValueError('source outside source directory')
        raw = p.read_bytes()
        if sha(raw) != row['sourceSha256']: raise ValueError(f'source hash mismatch: {key}')
        with Image.open(io.BytesIO(raw)) as im:
            if getattr(im,'n_frames',1) != 1 or im.mode not in ('RGB','RGBA','L'): raise ValueError('unsupported source mode or frame count')
            box = row['box']; w,h = im.size
            if len(box)!=4 or any(type(v) is not int for v in box) or not (0<=box[0]<box[2]<=w and 0<=box[1]<box[3]<=h): raise ValueError('invalid crop box')
            crop=im.crop(tuple(box)); buf=io.BytesIO(); crop.save(buf,format='PNG'); data=buf.getvalue()
            record={**row,'sourceDimensions':[w,h],'sampleDimensions':list(crop.size),'mode':crop.mode,'pixelSha256':sha(crop.tobytes()),'sampleSha256':sha(data),'sampleFile':key+'.png','status':'inspection-candidate','rights':'unverified','publicationAuthorized':False}
        records.append(record); pending.append((key+'.png',data))
    manifest={'schema':'lemonpress/visual-sampler/v0','samples':records,'authority':'private inspection only; no reuse or publication admission'}
    pending.append(('sample-register.json',(json.dumps(manifest,indent=2,sort_keys=True)+'\n').encode()))
    out.mkdir(parents=True,exist_ok=True)
    for name,data in pending:
        p=out/name
        if p.exists() and p.read_bytes()!=data: raise ValueError(f'conflicting output: {p}')
    for name,data in pending: save_new(out/name,data)
    return manifest

if __name__=='__main__':
    if len(sys.argv)!=4: raise SystemExit(__doc__)
    sample(json.loads(Path(sys.argv[1]).read_text()),sys.argv[2],sys.argv[3])
