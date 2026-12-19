"""Generate a dwelling/v1 structural score from a local recording.
Requires Python 3, numpy, ffmpeg. No network. Original audio is read-only.
"""
import argparse, hashlib, json, pathlib, subprocess
import numpy as np
def excavate(path):
    rate = 8000
    x = np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",str(path),"-ac","1","-ar",str(rate),"-f","f32le","-"]),dtype="<f4")
    if not len(x): raise ValueError("Empty decoded recording")
    duration = len(x)/rate
    block = 800
    complete = x[:len(x)//block*block]
    db = 20*np.log10(np.maximum(np.sqrt(np.mean(complete.reshape(-1,block)**2,axis=1)),1e-8))
    cuts = [0.0]
    for t in range(60,int(duration)-30,60):
        a,b = max(0,(t-12)*10),min(len(db),(t+12)*10)
        if a<b: cuts.append(round((a+int(np.argmin(db[a:b])))/10,1))
    cuts.append(duration)
    pages = []
    for a,b in zip(cuts,cuts[1:]):
        y=x[round(a*rate):round(b*rate)]
        pages.append({"start":a,"end":b,"rms":round(float(20*np.log10(max(np.sqrt(np.mean(y*y)),1e-8))),2)})
    return {"schema":"dwelling/v1","sha256":hashlib.sha256(path.read_bytes()).hexdigest(),"duration":duration,"method":"mono 8 kHz; 100 ms RMS minima near 60 s grid (+/-12 s)","pages":pages}
if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("audio",type=pathlib.Path); p.add_argument("-o","--output",type=pathlib.Path,default=pathlib.Path("structure.json"))
    a=p.parse_args()
    if a.output.resolve()==a.audio.resolve(): p.error("Output must differ from source")
    with a.output.open("x",encoding="utf8") as f: json.dump(excavate(a.audio),f,indent=2)
