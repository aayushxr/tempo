"""Every frame's place against the still photo (still.jpg): the wall's similarity transform, lightly smoothed. Saves lock.npy (N,2,3), mapping clip pixels to 1920x1012 photo pixels."""
import cv2,numpy as np,os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
N=int(sys.argv[1]); K=cv2.imread(HERE+'/still.jpg'); g=cv2.cvtColor(K,cv2.COLOR_BGR2GRAY)
m=np.zeros_like(g); m[140:440,90:1720]=255; m[230:460,430:720]=0
det=cv2.SIFT_create(2500); k0,d0=det.detectAndCompute(g,m); bf=cv2.BFMatcher()
c=cv2.VideoCapture(HERE+'/../../public/video/kitchen-hero.mp4'); P=[]
fm=np.zeros((674,1280),np.uint8); fm[80:300]=255
d1=cv2.SIFT_create(1200)
for i in range(N):
    ok,f=c.read(); k,d=d1.detectAndCompute(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),fm)
    G=[a for a,b in bf.knnMatch(d,d0,k=2) if a.distance<.7*b.distance]
    A,inl=cv2.estimateAffinePartial2D(np.float32([k[a.queryIdx].pt for a in G]),np.float32([k0[a.trainIdx].pt for a in G]),ransacReprojThreshold=3)
    s=np.hypot(A[0,0],A[1,0]); r=np.arctan2(A[1,0],A[0,0]); ctr=A@np.array([640,200,1]); P.append((s,r,ctr[0],ctr[1],inl.sum()))
P=np.array(P); print('scale',P[:,0].min(),P[:,0].max(),'rot',np.degrees(P[:,1]).min(),np.degrees(P[:,1]).max(),'x',P[:,2].min(),P[:,2].max(),'y',P[:,3].min(),P[:,3].max(),'inliers min',P[:,4].min())
w=np.hanning(9)[1:-1]; w/=w.sum()
Q=np.stack([np.convolve(np.pad(P[:,j],3,'edge'),w,'valid') for j in range(4)],1); print('jitter removed rms px',np.sqrt(((P[:,2:4]-Q[:,2:4])**2).mean(0)))
out=[]
for s,r,x,y in Q:
    R=s*np.array([[np.cos(r),-np.sin(r)],[np.sin(r),np.cos(r)]]); t=np.array([x,y])-R@np.array([640,200]); out.append(np.c_[R,t])
np.save('lock.npy',np.array(out))
