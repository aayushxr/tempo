/* eslint-disable */
// The kit in 3D (the models from our product films), and `frame(p)`: the kit film at p, from 0 to 1.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

{const CH=THREE.ShaderChunk,q=CH.shadowmap_pars_fragment,a=q.indexOf('float phi = interleavedGradientNoise'),b=q.indexOf('* 0.2;',a)+6;
CH.shadowmap_pars_fragment=q.slice(0,a)+'shadow=0.;for(int i=0;i<48;i++)shadow+=texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(i,48,0.)*radius,shadowCoord.z));shadow/=48.;'+q.slice(b)}
const cv=document.getElementById('cv'),r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});
r.setPixelRatio(1);r.setSize(1080,1350,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.NoToneMapping;
const sc=new THREE.Scene(),BG=new THREE.Color('#E9E4FB');sc.background=BG.clone();
sc.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.05).texture;sc.environmentIntensity=.62;
const cam=new THREE.PerspectiveCamera(30,1080/1350,.1,100);
const key=new THREE.DirectionalLight('#fff',2.1);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=7;key.shadow.bias=-.0006;key.shadow.normalBias=.02;Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,far:30});sc.add(key);const rim=new THREE.DirectionalLight('#cfc2ff',.9);rim.position.set(6,3,-5);sc.add(rim);const glow=new THREE.PointLight('#2DD4A0',0,5.5,1.8);sc.add(glow);
const white=new THREE.MeshStandardMaterial({color:'#eae7f3',roughness:.55}),dark=new THREE.MeshStandardMaterial({color:'#2a2140',roughness:.5});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({color:'#3a2a86',opacity:.2}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
// logo decals from the real logo paths
const tex=(paths,vb,W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.scale(W/vb[2],H/vb[3]);g.translate(-vb[0],-vb[1]);g.fillStyle='#6634EE';paths.forEach(p=>g.fill(new Path2D(p)));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const L=window.LOGO,nT=tex([L.n],[3,-36,39,37],780,740),wT=tex([L.full],[-.1,-46.43,220.86,51.01],1760,408);
const dec=(t,w,h)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));
const led=()=>new THREE.MeshStandardMaterial({color:'#2DD4A0',emissive:'#2DD4A0',emissiveIntensity:0,roughness:.4});
// sensor: a round-edged disc, lying flat, radius 1, height .42
const prof=[];{const R=1,H=.21,e=.19;prof.push(new THREE.Vector2(0,-H));for(let i=0;i<=10;i++){const a=-Math.PI/2+i/10*Math.PI/2;prof.push(new THREE.Vector2(R-e+Math.cos(a)*e,-H+e+Math.sin(a)*e))}prof.push(new THREE.Vector2(R-.012,.0),new THREE.Vector2(R-.012,.012),new THREE.Vector2(R,.02));for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;prof.push(new THREE.Vector2(R-e+Math.cos(a)*e,H-e+Math.sin(a)*e))}prof.push(new THREE.Vector2(0,H))}
const dg=new THREE.LatheGeometry(prof,96),lg=new THREE.CylinderGeometry(.055,.055,.012,72);
function sensor(){const g=new THREE.Group(),b=new THREE.Mesh(dg,white);b.castShadow=b.receiveShadow=true;const d=dec(nT,.74,.70);d.rotation.x=-Math.PI/2;d.position.set(0,.2125,-.08);const l=new THREE.Mesh(lg,led());l.position.set(0,.212,.5);g.add(b,d,l);g.led=l.material;return g}
function base(){const g=new THREE.Group();const b=new THREE.Mesh(new RoundedBoxGeometry(4.6,1,3,10,.42),white);b.castShadow=b.receiveShadow=true;b.position.y=.56;const d=dec(wT,2.2,.51);d.rotation.x=-Math.PI/2;d.position.set(-.85,1.0625,.45);
 const l=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.02,24),led());l.rotation.x=Math.PI/2;l.position.set(-1.7,.56,1.5);
 const a=new THREE.Mesh(new THREE.CapsuleGeometry(.11,2.2,8,24),dark);a.position.set(1.8,2.3,-1.1);a.castShadow=true;const a2=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.36,24),dark);a2.position.set(1.8,1.2,-1.1);g.add(b,d,l,a,a2);g.led=l.material;return g}
// fridge interior
const fr=new THREE.Group();{const wall=new THREE.MeshStandardMaterial({color:'#dfe3ee',roughness:.55,side:2}),st=new THREE.MeshStandardMaterial({color:'#b9bfcd',roughness:.28,metalness:.75,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
 const bx=(w,h,d,x,y,z,m)=>{const e=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(w,h,d)*.18),m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;fr.add(e);return e};
 bx(9,8.4,.2,0,2.6,-3,wall).castShadow=false;bx(.2,8.4,6,-4.4,2.6,0,wall).castShadow=false;bx(.2,8.4,6,4.4,2.6,0,wall).castShadow=false;
 for(const y of [-.05]){for(let i=0;i<22;i++)bx(.06,.06,5.6,-4.2+i*.4,y,-.1,st);bx(8.7,.1,.1,0,y,2.7,st);bx(8.7,.1,.1,0,y,-2.8,st)}
 const C=(c,ro=.5)=>new THREE.MeshStandardMaterial({color:c,roughness:ro});
 const tub=(x,z,w,d,h,c)=>{bx(w,h,d,x,h/2,z,C('#f3f5f9',.35));bx(w+.1,.16,d+.1,x,h+.06,z,C(c))};
 tub(-3,-1.4,1.9,1.9,1.35,'#4f8f6b');tub(-.9,-1.7,1.8,1.6,1.0,'#c9563f');tub(-.9,-1.7,1.6,1.4,2.05,'#c9563f');tub(2.9,-1.3,2.0,2.1,1.5,'#3f72b5');
 const bot=(x,z,c)=>{const e=new THREE.Mesh(new THREE.CylinderGeometry(.34,.36,1.5,28),C('#fbfbfb',.3));e.position.set(x,.75,z);const t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.28,20),C(c));t.position.set(x,1.72,z);[e,t].forEach(o=>{o.castShadow=o.receiveShadow=true;fr.add(o)})};
 bot(.85,-1.9,'#3f72b5');bot(1.5,-1.500,'#3f72b5');const back=bx(9,.02,6,0,-1.6,0,C('#c3c9d8'));back.castShadow=false}
fr.visible=false;sc.add(fr);
const hero=sensor();sc.add(hero);
// the light's blink in the opening shot: a soft mint halo on the sensor's face, and a darker light between blinks
const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);[[0,1],[.2,.85],[.45,.35],[.75,.08],[1,0]].forEach(([p,a])=>q.addColorStop(p,`rgba(64,255,200,${a})`));g.fillStyle=q;g.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(.62,.62),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));m.rotation.x=-Math.PI/2;m.position.set(0,.2135,.5);m.visible=false;hero.add(m);return m})();
const LON=new THREE.Color('#2DD4A0'),LOFF=new THREE.Color('#17805f'),BLINK=[2.0,2.6,3.2];const S=[];for(let i=0;i<14;i++){const s=sensor();s.visible=false;sc.add(s);S.push(s)}const B=base();B.visible=false;sc.add(B);
const cl=(a,b,t)=>Math.min(1,Math.max(0,(t-a)/(b-a))),io=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,o=u=>1-Math.pow(1-u,3),mx=(a,b,u)=>a+(b-a)*u;
const drop=u=>{ // fall, then two small bounces
 if(u<=0)return 1;if(u>=1)return 0;if(u<.5)return 1-(u/.5)**2;if(u<.8){const v=(u-.5)/.3;return .09*4*v*(1-v)}const v=(u-.8)/.2;return .02*4*v*(1-v)};
const io2=u=>u<.5?2*u*u:1-2*(1-u)*(1-u);
const look=(p,q)=>{cam.position.set(...p);cam.lookAt(...q)};

const arc=(u,h)=>4*u*(1-u)*h, pr=new THREE.Vector3();
// ---- kit film: the upright sensor turns, the base station turns in beside it, the other sensors settle ----
const FW=1440,FH=1440;
// the power cable: out of the back of the base station and off to the right, drawn once the base has settled
const cg=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.5,.42,-1.35],[1.75,.3,-1.9],[2.5,.1,-2.35],[3.7,.075,-2.2],[5.2,.075,-1.7],[7.5,.075,-1.5]].map(a=>new THREE.Vector3(...a))),160,.075,12,false),cable=new THREE.Mesh(cg,dark);
cable.castShadow=true;B.add(cable);
const seg=(a,b,p)=>io2(cl(a,b,p));
window.frame=p=>{
 r.setSize(FW,FH,false);cam.aspect=FW/FH;cam.clearViewOffset();cam.updateProjectionMatrix();
 sc.background=new THREE.Color('#f4f1ff');fr.visible=false;floor.visible=true;floor.material.opacity=.2;S.forEach(s=>s.visible=false);halo.visible=false;glow.intensity=0;
 sc.environmentIntensity=.46;key.intensity=1.15;rim.intensity=.9;key.position.set(-4,8,5);key.shadow.camera.left=-9;key.shadow.camera.right=9;key.shadow.camera.updateProjectionMatrix();
 const on=.8;
 const P=[[-1.75,1.0,.7,Math.PI/2-.08,.35],[-3.6,.21,.9,0,.3],[-3.45,.63,.95,0,-.25],[-1.5,.21,2.6,0,-.2]];
 const turn=seg(0,.62,p);
 [hero,...S].slice(0,4).forEach((s,i)=>{const q=P[i];s.scale.setScalar(1);s.rotation.order='YXZ';s.led.color.copy(LON);s.led.emissiveIntensity=on;
  if(i===0){s.visible=true;s.position.set(q[0],q[1],q[2]);s.rotation.set(q[3],q[4]-Math.PI*2*(1-turn),0);return}
  const a=[0,.55,.68,.6][i],u=o(cl(a,a+.27,p));s.visible=u>0;
  s.position.set(q[0]+(i===3?1.2:-5.5)*(1-u),q[1]+(i===2?1.6*(1-u):0),q[2]+(i===3?6:0)*(1-u));s.rotation.set(q[3],q[4]-Math.PI*1.5*(1-u),0)});
 const b=o(cl(.24,.86,p));B.visible=p>.2;B.scale.setScalar(1);B.position.set(1.15+11*(1-b),0,-.8);B.rotation.y=.42-Math.PI*1.75*(1-b);B.led.emissiveIntensity=on;
 const k=seg(.7,.95,p);cable.visible=k>0;cg.setDrawRange(0,Math.round(160*k)*12*6);
 const c=seg(.12,.8,p);
 cam.zoom=1.115;cam.updateProjectionMatrix();
 look([mx(-1.75,-.4,c),mx(2.2,6.2,c),mx(9.6,23,c)],[mx(-1.75,-.18,c),mx(1.0,1.35,c),mx(.7,0,c)]);
 r.render(sc,cam);return cv.toDataURL('image/webp',.97)};
window.at=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).project(cam);return [(v.x+1)*50,(1-v.y)*50]};
