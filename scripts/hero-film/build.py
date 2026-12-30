"""The hero film: the shot held still against the photo, joined into a loop. Kitchen on top, the chef's outline below, for the part of the picture the name can reach (PX, PY, MW, MH in film pixels)."""
import cv2,numpy as np,os,sys,subprocess
HERE=os.path.dirname(os.path.abspath(__file__))
A,B,K=int(sys.argv[1]),int(sys.argv[2]),12      # the loop's frames, and how many the join is spread over
W,H=1720,893; OW,OH=1600,830; MW,MH=800,415; PX,PY=186,200; TH=OH+416
T=np.load('lock.npy')
still=cv2.imread(HERE+'/still.jpg')[:H,:W].astype(np.float32)
CLIP=HERE+'/../../public/video/kitchen-hero.mp4'
# Upper body (photo 330..950 x 60..680): the fine outline from cut.py and steady.py, fading into the rough one at its borders.
FX,FY,FN=330,60,620; near=np.zeros((H,W),np.float32); near[FY+24:FY+FN-24,FX+24:FX+FN-24]=1; near=cv2.GaussianBlur(near,(0,0),8)
def fine(i,p):
    a=cv2.imread(f'steady/{i:03d}.png',0); q=np.zeros((H,W),np.uint8); q[FY:FY+FN,FX:FX+FN]=cv2.resize(a,(FN,FN),interpolation=cv2.INTER_AREA)
    return (q*near+p*(1-near)).astype(np.uint8)
def frames(z=1.0):
    """The loop's frames (and the K before it), held still, one at a time: picture and outline."""
    v=cv2.VideoCapture(CLIP); m=cv2.VideoCapture('matte.mkv'); size=(int(W*z),int(H*z))
    for i in range(B):
        _,f=v.read(); _,p=m.read()
        if i>=A-K:
            p=fine(i,cv2.warpAffine(p[...,0],T[i],(W,H),flags=cv2.INTER_LINEAR))
            yield cv2.warpAffine(f,T[i]*z,size,flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE),p if z==1 else cv2.resize(p,size,interpolation=cv2.INTER_AREA)
# Where anything moves: him (with room to spare), and whatever changes over the loop. The rest is the sharp still.
Z=.25; h,w0=int(H*Z),int(W*Z); act=np.zeros((h,w0),np.uint8); s1=np.zeros((h,w0)); s2=s1.copy(); tot=np.zeros((h,w0,3)); c=0
for f,p in frames(Z):
    act|=(p>8).astype(np.uint8); g=cv2.GaussianBlur(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(0,0),1).astype(float); s1+=g; s2+=g*g; tot+=f; c+=1
sd=np.sqrt(np.maximum(s2/c-(s1/c)**2,0)); E=lambda n:np.ones((n,n),np.uint8)
act=cv2.dilate(act,E(15))|cv2.dilate((sd>7).astype(np.uint8),E(11))
act=cv2.morphologyEx(act,cv2.MORPH_CLOSE,E(21)); act[:,int(1130*Z):]=0
s=cv2.GaussianBlur(cv2.resize(cv2.erode(act,E(7)).astype(np.float32),(W,H)),(0,0),12)[...,None]
cv2.imwrite('act.png',(s*255).astype(np.uint8))
# The clip's colours matched to the still's, on the wall both show.
sm=cv2.resize(still,(w0,h),interpolation=cv2.INTER_AREA); q=act==0; q[:int(140*Z)]=0; q[int(780*Z):]=0
gain=(sm[q].mean(0)/(tot/c)[q].mean(0)).astype(np.float32); print('gain',gain,'moving part',round(float(s.mean()),2))
ys,xs=np.where(s[...,0]>.002); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; box=np.s_[y0:y1,x0:x1]; print('worked on',box)
def kitchen(f):
    f=f[box].astype(np.float32)*gain; b=cv2.GaussianBlur(f,(0,0),1.6); f=(f+(f-b)*.45)
    k=still.copy(); k[box]=f*s[box]+still[box]*(1-s[box]); return k
o=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{OW}x{TH}','-r','25','-i','-','-c:v','libx264','-preset','slow','-crf',sys.argv[3],'-profile:v','high','-level','4.2','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv','-movflags','+faststart','-an','hero.mp4'],stdin=subprocess.PIPE)
n=B-A; head=[]
for i,(f,p) in enumerate(frames()):
    k=kitchen(f); p=p.astype(np.float32)
    if i<K: head.append((k.clip(0,255).astype(np.uint8),p.astype(np.uint8))); continue
    i-=K; left=n-i
    if left<=K:
        x=1-(left-.5)/K; x=x*x*(3-2*x); j=K-left; k=k*(1-x)+head[j][0]*x; p=p*(1-x)+head[j][1]*x
    if i==0: cv2.imwrite('first.png',k.clip(0,255).astype(np.uint8)); cv2.imwrite('first-matte.png',p.astype(np.uint8))
    out=np.zeros((TH,OW,3),np.uint8); out[:OH]=cv2.resize(k.clip(0,255).astype(np.uint8),(OW,OH),interpolation=cv2.INTER_AREA)
    out[OH:OH+MH,:MW]=cv2.resize(p.astype(np.uint8),(OW,OH),interpolation=cv2.INTER_AREA)[PY:PY+MH,PX:PX+MW,None]; o.stdin.write(out.tobytes())
o.stdin.close(); o.wait()
