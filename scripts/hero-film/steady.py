"""Stops the hairline shimmering: steady.py CROPS FINE OUT A-B. The head moves as one piece, so each frame's hair outline becomes the middle value of its neighbours', lined up on the head."""
import cv2,numpy as np,os,sys
crops,fine,out=sys.argv[1:4]; A,B=map(int,sys.argv[4].split('-')); R=7; os.makedirs(out,exist_ok=True); N=range(A,B)
G={i:cv2.imread(f'{crops}/{i:03d}.png',0) for i in N}; P={i:cv2.imread(f'{fine}/{i:03d}.png',0) for i in N}
def top(p):
    """The first row where he is clearly there, above the shoulders."""
    return int(np.argmax((p>200).sum(1)>40))
Y={i:top(P[i]) for i in N}; t=np.array([Y[i] for i in N]); t=np.array([np.median(t[max(0,k-4):k+5]) for k in range(len(t))]); Y=dict(zip(N,t.astype(int)))
step={}; low=99
for i in list(N)[:-1]:      # the head's move from frame i to i+1
    m=np.zeros_like(P[i]); y=Y[i]; m[y+15:y+250]=(cv2.erode(P[i],np.ones((9,9),np.uint8))[y+15:y+250]>240)*255
    p=cv2.goodFeaturesToTrack(G[i],250,.005,6,mask=m); q,st,_=cv2.calcOpticalFlowPyrLK(G[i],G[i+1],p,None,winSize=(25,25),maxLevel=3); s=st[:,0]==1
    M,inl=cv2.estimateAffinePartial2D(p[s],q[s],ransacReprojThreshold=1.5); step[i]=np.vstack([M,[0,0,1]]); low=min(low,int(inl.sum()))
print('fewest points agreeing on a move',low)
for i in N:
    y=max(0,Y[i]-60); h=Y[i]+190-y; L=[P[i][y:y+h].astype(np.float32)]      # only the rows it changes
    for d in (1,-1):
        M=np.eye(3); j=i
        for _ in range(R):
            j+=d
            if j not in P: break
            M=M@np.linalg.inv(step[j-1]) if d==1 else M@step[j]      # from frame j to frame i
            C=M[:2].copy(); C[1,2]-=y; L.append(cv2.warpAffine(P[j],C,(1024,h),flags=cv2.INTER_LINEAR).astype(np.float32))
    L=np.sort(np.stack(L),0); k=len(L); mid=L[k//4:k-k//4].mean(0)      # the middle half, averaged
    w=np.clip((Y[i]+190-np.arange(y,y+h,dtype=np.float32)[:,None])/60,0,1)      # hair and forehead only: hands and arms keep their own outline
    o=P[i].copy(); o[y:y+h]=(mid*w+o[y:y+h]*(1-w)+.5).astype(np.uint8); cv2.imwrite(f'{out}/{i:03d}.png',o)
