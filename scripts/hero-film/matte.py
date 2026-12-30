"""matte.py CLIP MODEL OUT [START N]: the person's matte for every frame, as a gray lossless clip the size of CLIP."""
import sys,subprocess,time
import numpy as np, onnxruntime as ort
clip,model,out=sys.argv[1:4]; a=int(sys.argv[4]) if len(sys.argv)>4 else 0; n=int(sys.argv[5]) if len(sys.argv)>5 else 10**9
W,H=1280,674
r=subprocess.Popen(['ffmpeg','-v','error','-i',clip,'-vf',f'select=gte(n\\,{a})','-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','gray','-s',f'{W}x{H}','-r','25','-i','-','-c:v','ffv1',out],stdin=subprocess.PIPE)
o=ort.SessionOptions(); o.intra_op_num_threads=2
s=ort.InferenceSession(model,o,providers=['CPUExecutionProvider'])
rec=[np.zeros((1,1,1,1),np.float32)]*4; ds=np.array([0.4],np.float32); t=time.time(); i=0
# Warm the model's memory on the first frame, so the matte is steady from the start.
first=True
while i<n:
    b=r.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    x=(np.frombuffer(b,np.uint8).reshape(1,H,W,3).transpose(0,3,1,2)/255).astype(np.float32)
    for _ in range(6 if first else 1):
        fgr,pha,*rec=s.run(None,{'src':x,'r1i':rec[0],'r2i':rec[1],'r3i':rec[2],'r4i':rec[3],'downsample_ratio':ds})
    first=False
    w.stdin.write((pha[0,0].clip(0,1)*255+.5).astype(np.uint8).tobytes()); i+=1
    if i%50==0: print(i,round((time.time()-t)/i,2),'s/frame',flush=True)
w.stdin.close(); w.wait(); r.kill(); print('done',i,round(time.time()-t))
