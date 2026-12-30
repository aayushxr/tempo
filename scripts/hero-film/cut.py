"""The fine outline of a person, one image at a time: cut.py MODEL SIZE GAMMA IN_DIR OUT_DIR (BiRefNet; needs an Apple graphics chip)."""
import torch,sys,glob,os,time,numpy as np
from PIL import Image
from transformers import AutoModelForImageSegmentation
name,size,gam,src,out=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),sys.argv[4],sys.argv[5]
os.makedirs(out,exist_ok=True); d='mps'
m=AutoModelForImageSegmentation.from_pretrained('ZhengPeng7/'+name,trust_remote_code=True).to(d).eval().half()
mean=torch.tensor([.485,.456,.406],device=d).view(1,3,1,1); sd=torch.tensor([.229,.224,.225],device=d).view(1,3,1,1); t=time.time(); n=0
for p in sorted(glob.glob(src+'/*.png')):
    o=f'{out}/{os.path.basename(p)}'
    if os.path.exists(o): continue
    im=Image.open(p).convert('RGB'); x=torch.from_numpy(np.asarray(im.resize((size,size),Image.LANCZOS)).copy()).to(d).permute(2,0,1)[None].float()/255
    x=((x**gam-mean)/sd).half()
    with torch.no_grad(): a=m(x)[-1].sigmoid()[0,0].float().cpu().numpy()
    Image.fromarray((a*255+.5).astype(np.uint8)).resize(im.size,Image.LANCZOS).save(o); n+=1
print(name,size,gam,n,'frames',round((time.time()-t)/max(n,1),2),'s each',flush=True)
