"""Upper-body squares (photo px 330..950 x 60..680) of the steadied clip, for the cutter: crops.py OUT i i i | A-B"""
import cv2,numpy as np,os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
T=np.load('lock.npy'); a=sys.argv[2:]; I=set(range(*map(int,a[0].split('-')))) if '-' in a[0] else set(map(int,a))
v=cv2.VideoCapture(HERE+'/../../public/video/kitchen-hero.mp4'); z=1024/620; M=np.array([[z,0,-330*z],[0,z,-60*z],[0,0,1]])
for i in range(max(I)+1):
    _,f=v.read()
    if i in I: cv2.imwrite(f'{sys.argv[1]}/{i:03d}.png',cv2.warpAffine(f,(M@np.vstack([T[i],[0,0,1]]))[:2],(1024,1024),flags=cv2.INTER_CUBIC))
