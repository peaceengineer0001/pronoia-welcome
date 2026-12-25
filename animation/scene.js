// Pronoia Capital Intelligence hero scenes. Serve the repository root, open animation/scene.html?s=home in headless Chromium, and step window.frame(t) at 30 fps up to window.LEN seconds.
import * as T from 'three';
const Q=new URLSearchParams(location.search),S=Q.get('s')||'home',W=+Q.get('w')||1920,H=+Q.get('h')||1080;
const LEN=window.LEN={home:24,reports:24,philosophy:16,readiness:12,realms:24,clients:20,opportunities:20}[S],TAU=Math.PI*2;
const GOLD=new T.Color('#f5b942'),MINT=new T.Color('#7ff0cf'),PALE=new T.Color('#dff3ec'),GREY=new T.Color('#8a9c98');
const REALMS=['Energy','Water','Food','Health','Shelter','Waste','Education','Communication','Transportation','Manufacturing','Economics','Governance'];
const PICS=['earth_night','ocean_sunrise','tomatoes','glasshouses','shelter','salt_flakes','greenhouse','mesh','ocean_sunrise','container','coin','mandala'];
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H);document.body.append(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,200);
let seed=11;const rnd=()=>(seed=seed*16807%2147483647,(seed-1)/2147483646);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mod=v=>((v%1)+1)%1;
await Promise.all(['300 80px Fraunces','500 40px "Space Grotesk"'].map(f=>document.fonts.load(f)));
const tex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
{ // backdrop
 const b=tex(cv(1024,576,(x,w,h)=>{x.fillStyle='#06312e';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w*.7,h*.52,0,w*.7,h*.52,w*.5);g.addColorStop(0,'#0f5a51');g.addColorStop(.5,'#093f3a');g.addColorStop(1,'rgba(6,49,46,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}));sc.background=b}
const glowT=tex(cv(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}));
const glow=(col,s,o=.6)=>{const p=new T.Sprite(new T.SpriteMaterial({map:glowT,color:col,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));p.scale.set(s,s,1);return p};
const label=(s,h=.34,col='#ffffff',align='center')=>{const f='300 72px Fraunces';const m=document.createElement('canvas').getContext('2d');m.font=f;const w=Math.ceil(m.measureText(s).width)+24;
 const p=new T.Sprite(new T.SpriteMaterial({map:tex(cv(w,100,x=>{x.font=f;x.fillStyle=col;x.textBaseline='middle';x.fillText(s,12,52)})),transparent:true,depthWrite:false}));p.scale.set(h*w/100,h,1);p.renderOrder=5;if(align=='right')p.center.set(1,.5);if(align=='left')p.center.set(0,.5);return p};
const ring=(r,w,col,o)=>new T.Mesh(new T.TorusGeometry(r,w,10,160),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o}));
// particle cloud: fn(i,u,out) -> sets position, colour and alpha for particle i at phase u
function cloud(n,trail,gap,size,fn){const N=n*trail,g=new T.BufferGeometry(),P=new Float32Array(N*3),C=new Float32Array(N*4);
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('col',new T.BufferAttribute(C,4));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{s:{value:size*H}},vertexShader:'attribute vec4 col;varying vec4 c;uniform float s;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=max(1.2,s/-p.z);}',fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.2,d);gl_FragColor=vec4(c.rgb,c.a*a);\n#include <colorspace_fragment>\n}'});
 const o=new T.Points(g,m);o.frustumCulled=false;const ph=Array.from({length:n},rnd),out={p:new T.Vector3,c:new T.Color,a:1};
 return {o,up(k){for(let i=0;i<n;i++)for(let j=0;j<trail;j++){fn(i,mod(k+ph[i]-j*gap),out);const q=i*trail+j;P[q*3]=out.p.x;P[q*3+1]=out.p.y;P[q*3+2]=out.p.z;C[q*4]=out.c.r;C[q*4+1]=out.c.g;C[q*4+2]=out.c.b;C[q*4+3]=out.a*(1-j/trail)}g.attributes.position.needsUpdate=g.attributes.col.needsUpdate=true}}}
const img=n=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src='../assets/img/'+n+'.jpg'});
const cover=(x,i,w,h)=>{const s=Math.max(w/i.width,h/i.height);x.drawImage(i,(w-i.width*s)/2,(h-i.height*s)/2,i.width*s,i.height*s)};
// shift the picture right, so the headline has the left side
const place=(dist,y,look=0,off=.2)=>{cam.position.set(0,y,dist);cam.lookAt(0,look,0);cam.setViewOffset(W,H,-W*off,0,W,H)};
let draw;

if(S==='home'){
 place(17.5,4.4,.1);
 const G=[4.1,3.3,2.5,1.7,.9],names=['Safety','Evidence','Regulation','IP and title','Independence'],gates=[];
 G.forEach((y,i)=>{const r=1.5-i*.13,g=new T.Group();g.position.y=y;const a=ring(r,.022,PALE,.95);a.rotation.x=Math.PI/2;const d=new T.Mesh(new T.CircleGeometry(r,64),new T.MeshBasicMaterial({color:MINT,transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false}));d.rotation.x=Math.PI/2;
  const l=label(names[i],.36);l.center.set(0,.5);l.position.set(r+.3,0,0);const ln=new T.Mesh(new T.BoxGeometry(.2,.012,.012),new T.MeshBasicMaterial({color:PALE}));ln.position.set(r+.12,0,0);g.add(a,d,l,ln);sc.add(g);gates.push({a,d})});
 const hub=new T.Group();hub.position.y=-2;sc.add(hub);
 [4.3,2.9,1.6].forEach((r,i)=>{const a=ring(r,i?.008:.02,i?PALE:MINT,i?.35:.8);a.rotation.x=Math.PI/2;hub.add(a)});
 const nodes=REALMS.map((n,i)=>{const a=i/12*TAU,g=new T.Group();g.position.set(Math.cos(a)*4.3,0,Math.sin(a)*4.3);const m=new T.Mesh(new T.SphereGeometry(.15,24,16),new T.MeshBasicMaterial({color:MINT}));const l=label(n,.4);l.position.y=-.48;g.add(m,glow(MINT,1.3,.5),l);hub.add(g);return {g,m,l,a}});
 const spokes=nodes.map(n=>{const g=new T.BufferGeometry().setFromPoints([new T.Vector3,n.g.position]);const l=new T.Line(g,new T.LineBasicMaterial({color:MINT,transparent:true,opacity:.28}));hub.add(l)});
 const core=new T.Mesh(new T.IcosahedronGeometry(.62,3),new T.MeshBasicMaterial({color:PALE,wireframe:true,transparent:true,opacity:.5}));hub.add(core,glow(MINT,4,.55),glow(PALE,1.7,.8));
 const D=Array.from({length:1500},(_,i)=>({a:rnd()*TAU,r:Math.sqrt(rnd()),n:i%12,rej:i%5===0?Math.floor(rnd()*5):-1,s:rnd()-.5,w:rnd()}));let rot=0;
 // capital falls through the gates, some is turned away, the rest feeds a realm and rises again
 const c=cloud(1500,7,.0032,.095,(i,u,o)=>{const d=D[i];o.a=1;
  if(d.rej>=0){const y0=6.4,yg=G[d.rej],f=u/.5;if(f<1){const y=y0+(yg-y0)*f;const r=(1.35-.1*d.rej)*d.r*(1+1.1*(1-f));o.p.set(Math.cos(d.a)*r,y,Math.sin(d.a)*r);o.c.copy(GOLD);o.a=sm(0,.15,f)}else{const k=(u-.5)/.3,r=1.35*d.r+k*3.4;o.p.set(Math.cos(d.a)*r,yg+k*.5-k*k*1.6,Math.sin(d.a)*r);o.c.copy(GOLD).lerp(GREY,cl(k*3));o.a=.6*cl(1-k)}return}
  if(u<.42){const f=u/.42,y=6.4-7.9*f,r=d.r*(1.25-.75*f+.9*sm(.3,0,f));o.p.set(Math.cos(d.a+f*1.5)*r,y,Math.sin(d.a+f*1.5)*r);o.c.copy(GOLD).lerp(MINT,sm(.28,.68,f));o.a=sm(0,.12,f)}
  else if(u<.66){const f=(u-.42)/.24,b=d.n/12*TAU+rot,r=4.3*sm(0,1,f);const s=d.s*.35*Math.sin(f*Math.PI);o.p.set(Math.cos(b)*r-Math.sin(b)*s,-2+.35*Math.sin(f*Math.PI)*d.w+(1-f)*.45*(1-f),Math.sin(b)*r+Math.cos(b)*s);o.c.copy(MINT)}
  else{const f=(u-.66)/.34,b=d.n/12*TAU+rot+d.s*.5*f+f*.5,th=f*Math.PI*.86;const r=.6+3.7*Math.cos(th*.5)+1.7*Math.sin(th);o.p.set(Math.cos(b)*r,-2+8.2*sm(0,1,f),Math.sin(b)*r);o.c.copy(MINT).lerp(GOLD,sm(.35,.95,f));o.a=.8*sm(1,.7,f)}});
 sc.add(c.o);
 draw=t=>{const k=t/LEN;rot=-k*TAU;hub.rotation.y=-rot;core.rotation.set(k*TAU,k*TAU*2,0);c.up(k*3);
  gates.forEach((g,i)=>{const p=.5+.5*Math.sin(TAU*(k*8-i*.16));g.a.material.opacity=.55+.45*p;g.d.material.opacity=.05+.09*p});
  nodes.forEach((n,i)=>{const z=Math.sin(n.a+rot);n.l.material.opacity=.32+.68*sm(-1,.35,z);n.m.scale.setScalar(1+.25*Math.sin(TAU*(k*6+i/12)))});
  cam.position.x=Math.sin(TAU*k)*1.1;cam.lookAt(0,.45,0)};
}
if(S==='reports'){
 place(15,1.6,-.1);const g=new T.Group();sc.add(g);const ims=await Promise.all(PICS.map(img));
 const cards=REALMS.map((n,i)=>{const t=tex(cv(600,800,(x,w,h)=>{cover(x,ims[i],w,h);const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(4,33,31,.85)');q.addColorStop(.4,'rgba(4,33,31,.1)');q.addColorStop(1,'rgba(4,33,31,.92)');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='300 34px Fraunces';x.fillText('Pronoia',44,72);x.fillStyle='#f5b942';x.fillText('Capital Intelligence',44+x.measureText('Pronoia ').width,72);x.fillStyle='#fff';x.font=`300 ${n.length>11?68:86}px Fraunces`;x.fillText(n,40,h-104);x.font='500 26px "Space Grotesk"';x.fillText('Special report',44,h-52)}));
  const side=new T.MeshBasicMaterial({color:'#e9f3f0'}),m=new T.Mesh(new T.BoxGeometry(2.1,2.8,.07),[side,side,side,side,new T.MeshBasicMaterial({map:t}),new T.MeshBasicMaterial({color:'#0a4a44'})]);const a=i/12*TAU;m.position.set(Math.sin(a)*4.7,0,Math.cos(a)*4.7);m.rotation.y=a;g.add(m);return m});
 const D=Array.from({length:700},()=>({a:rnd()*TAU,r:2+rnd()*5,y:rnd()*7-3.5}));const c=cloud(700,1,0,.045,(i,u,o)=>{const d=D[i];o.p.set(Math.cos(d.a)*d.r,((d.y+3.5+u*7)%7)-3.5,Math.sin(d.a)*d.r);o.c.copy(i%3?MINT:GOLD);o.a=.5*Math.sin(((d.y+3.5+u*7)%7)/7*Math.PI)});sc.add(c.o);
 const fl=ring(4.7,.015,MINT,.6);fl.rotation.x=Math.PI/2;fl.position.y=-1.75;sc.add(fl);
 draw=t=>{const k=t/LEN;g.rotation.y=-k*TAU;cards.forEach((m,i)=>{m.position.y=.14*Math.sin(TAU*(k*3+i/4));const z=Math.cos(i/12*TAU-k*TAU);m.material[4].color.setScalar(.35+.65*sm(-.6,.8,z))});c.up(k)};
}
if(S==='philosophy'){
 place(15,6.5,0);const D=Array.from({length:3000},()=>({a:rnd()*TAU,s:.55+.45*Math.sqrt(rnd())}));
 const c=cloud(3000,7,.0035,.085,(i,u,o)=>{const d=D[i],v=u*TAU,R0=2.7,r=2.15*d.s,b=d.a+u*TAU;const q=R0+r*Math.cos(v);o.p.set(Math.cos(b)*q,-r*Math.sin(v)*.95,Math.sin(b)*q);const w=.5+.5*Math.cos(v);o.c.copy(GOLD).lerp(MINT,sm(.15,.75,w));o.a=.8});
 sc.add(c.o,glow(GOLD,5,.35),glow(PALE,1.6,.7));draw=t=>{const k=t/LEN;c.up(k);cam.position.y=6.5+.7*Math.sin(TAU*k);cam.lookAt(0,-.2,0)};
}
if(S==='readiness'){
 place(19,7.6,.4);const g=new T.Group();g.rotation.y=-.2;sc.add(g);const bars=[];
 [[MINT,-1.9,'Technology'],[GOLD,1.5,'Business']].forEach(([col,z,name],s)=>{for(let i=0;i<9;i++){const h=.45+i*.5,x=(i-4)*.98;const m=new T.Mesh(new T.BoxGeometry(.8,h,1.25),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.2,depthWrite:false}));m.position.set(x,h/2-2.2,z);const e=new T.LineSegments(new T.EdgesGeometry(m.geometry),new T.LineBasicMaterial({color:col,transparent:true}));e.position.copy(m.position);const top=new T.Mesh(new T.PlaneGeometry(.8,1.25),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.7}));top.rotation.x=-Math.PI/2;top.position.set(x,h-2.19,z);const n=label(String(i+1),.55,'#ffffff');n.position.set(x,h-1.85,z);g.add(m,e,top,n);bars.push({m,e,top,n,i,s})}
  const l=label(name,.55);l.position.set(-4.6,-2,z+(s?.3:.3));l.center.set(1,.5);g.add(l)});
 const fl=new T.GridHelper(16,24,0x7ff0cf,0x7ff0cf);fl.material.transparent=true;fl.material.opacity=.12;fl.position.y=-2.21;g.add(fl);
 const c=cloud(420,8,.004,.09,(i,u,o)=>{const s=i%2,f=u,x=-4.6+f*9.2,z=(s?1.5:-1.9)+((i*37%100)/100-.5)*1;const st=cl((x+4.41)/.98,0,8);o.p.set(x,.45+st*.5-2.1+.25*Math.abs(Math.sin(st*Math.PI)),z);o.c.copy(s?GOLD:MINT);o.a=.7*Math.sin(f*Math.PI)});g.add(c.o);
 draw=t=>{const k=t/LEN;c.up(k*2);bars.forEach(b=>{const p=Math.max(0,1-Math.abs(mod(k*2-b.i/11-b.s*.06)-.1)*9);b.m.material.opacity=.16+.4*p;b.top.material.opacity=.5+.5*p;b.e.material.opacity=.55+.45*p;b.n.material.opacity=.7+.3*p});g.rotation.y=-.2+.2*Math.sin(TAU*k)};
}
if(S==='realms'){
 place(17.5,4.2,-.2);const g=new T.Group();sc.add(g);const ims=await Promise.all(PICS.map(img));const RR=4.6;
 const nodes=REALMS.map((n,i)=>{const a=i/12*TAU,p=new T.Vector3(Math.cos(a)*RR,0,Math.sin(a)*RR);const s=new T.Sprite(new T.SpriteMaterial({map:tex(cv(400,400,x=>{x.save();x.beginPath();x.arc(200,200,188,0,TAU);x.clip();cover(x,ims[i],400,400);x.restore();x.strokeStyle=i%2?'#7ff0cf':'#f5b942';x.lineWidth=9;x.beginPath();x.arc(200,200,192,0,TAU);x.stroke()})),transparent:true}));s.position.copy(p);s.scale.set(1.75,1.75,1);const l=label(n,.46);l.position.copy(p);l.center.set(.5,3.1);g.add(s,l);return {s,l,a}});
 [RR,3,1.7].forEach((r,i)=>{const a=ring(r,i?.008:.018,i?PALE:MINT,i?.3:.7);a.rotation.x=Math.PI/2;g.add(a)});
 const core=new T.Mesh(new T.IcosahedronGeometry(1.05,3),new T.MeshBasicMaterial({color:PALE,wireframe:true,transparent:true,opacity:.35}));sc.add(core,glow(MINT,5.5,.5),glow(PALE,2,.7));
 const D=Array.from({length:1300},()=>({s:rnd()-.5,h:rnd()}));const c=cloud(1300,6,.006,.085,(i,u,o)=>{const d=D[i],n=i%12,out=i%2,f=out?u:1-u,b=n/12*TAU+(out?1:-1)*.22*Math.sin(f*Math.PI)+d.s*.1,r=1+3.4*f;o.p.set(Math.cos(b)*r,Math.sin(f*Math.PI)*(out?.9:-.6)*(.5+d.h),Math.sin(b)*r);o.c.copy(out?MINT:GOLD);o.a=.7*Math.sin(u*Math.PI)});g.add(c.o);
 draw=t=>{const k=t/LEN;g.rotation.y=k*TAU;core.rotation.set(k*TAU,-k*TAU,0);c.up(k*5);nodes.forEach(n=>{const z=Math.sin(n.a-k*TAU),v=sm(-1.1,.6,z);n.s.material.color.setScalar(.35+.65*v);n.l.material.opacity=.25+.75*v})};
}
if(S==='opportunities'){
 place(16.5,2.2,-.1,.27);const g=new T.Group();sc.add(g);const NO=[17,4,26,9,21,13,30,6,23,11],LV=['743323334','875435634','743334544','643333444','644433444','643324333','633323443','544433443','554434333','553323334'],RR=4.5;
 const files=NO.map((n,i)=>{const t=tex(cv(600,800,(x,w,h)=>{x.fillStyle='#0b4a43';x.fillRect(0,0,w,h);x.strokeStyle='#7ff0cf';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.fillStyle='#f5b942';x.font='500 30px "Space Grotesk"';x.fillText('Opportunity',46,86);x.fillStyle='#fff';x.font='300 150px Fraunces';x.fillText(String(n),40,232);x.fillStyle='#021413';x.fillRect(46,286,w-92,40);x.fillRect(46,344,(w-92)*.62,40)}));
  const f=new T.Group(),a=i/NO.length*TAU,side=new T.MeshBasicMaterial({color:'#7ff0cf'}),face=new T.MeshBasicMaterial({map:t});f.add(new T.Mesh(new T.BoxGeometry(2.2,2.93,.07),[side,side,side,side,face,new T.MeshBasicMaterial({color:'#0a4a44'})]));
  const bars=Array.from({length:9},(_,k)=>{const h=LV[i][k]*.15,face=new T.MeshBasicMaterial({color:GOLD}),edge=new T.MeshBasicMaterial({color:GOLD}),m=new T.Mesh(new T.BoxGeometry(.15,1,.22),[edge,edge,face,edge,face,edge]);m.position.set(-.84+k*.21,0,.15);f.add(m);return {m,h}});
  const line=new T.Mesh(new T.BoxGeometry(2.3,.025,.3),new T.MeshBasicMaterial({color:PALE,transparent:true}));f.add(line);f.position.set(Math.sin(a)*RR,0,Math.cos(a)*RR);f.rotation.y=a;g.add(f);return {f,face,side,bars,line,a}});
 const fl=ring(RR,.015,MINT,.6);fl.rotation.x=Math.PI/2;fl.position.y=-1.85;sc.add(fl);
 const c=cloud(700,1,0,.045,(i,u,o)=>{const a=i*2.39996,r=1.5+(i%97)/97*5.5,y=mod(i*.618+u)*7;o.p.set(Math.cos(a)*r,y-3.5,Math.sin(a)*r);o.c.copy(i%3?MINT:GOLD);o.a=.45*Math.sin(y/7*Math.PI)});sc.add(c.o);
 draw=t=>{const k=t/LEN;g.rotation.y=-k*TAU;c.up(k);files.forEach((q,i)=>{const p=mod(k+.62-i/NO.length),v=.3+.7*sm(-.5,.8,Math.cos(q.a-k*TAU));q.f.position.y=.12*Math.sin(TAU*(k*3+i/4));q.face.color.setScalar(v);q.side.color.copy(MINT).multiplyScalar(v);
  // each file is scanned (bars are its levels in the nine business areas) as it comes round to the front, and its bars rise
  const s=cl((p-.42)/.12);q.line.position.set(0,1.42-2.84*s,.12);q.line.material.opacity=s>0&&s<1?1:0;
  q.bars.forEach((b,j)=>{const up=sm(.47+j*.008,.55+j*.008,p)*(1-sm(.95,.995,p)),h=.03+b.h*up;b.m.scale.y=h;b.m.position.y=-1.28+h/2;b.m.material[4].color.copy(GOLD).multiplyScalar(v);b.m.material[0].color.copy(GOLD).multiplyScalar(v*.45)})})};
}
if(S==='clients'){
 place(14.5,1.6,0);const g=new T.Group();g.rotation.z=.32;const sp=new T.Group();g.add(sp);sc.add(g);const RR=3.3,V=[],pins=[];
 {const n=3400,P=[],C=[];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996;P.push(Math.cos(a)*r*RR,y*RR,Math.sin(a)*r*RR)}
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));sp.add(new T.Points(ge,new T.PointsMaterial({color:MINT,size:.055,transparent:true,opacity:.75})))}
 sc.add(new T.Mesh(new T.SphereGeometry(RR*.985,64,48),new T.MeshBasicMaterial({color:'#073a36',transparent:true,opacity:.86})),glow(MINT,11,.28));
 for(let i=0;i<34;i++){const y=rnd()*1.5-.75,a=rnd()*TAU,r=Math.sqrt(1-y*y);V.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r))}
 V.forEach((v,i)=>{const p=glow(i%3?GOLD:PALE,.62,.95);p.material.depthTest=false;pins.push(p);p.position.copy(v).multiplyScalar(RR*1.01);sp.add(p)});
 const arcs=[],wp=new T.Vector3;for(let i=0;i<34;i++){const a=V[i],b=V.filter(v=>v!==a&&a.angleTo(v)<1.5&&a.angleTo(v)>.45);if(!b.length)continue;const e=b[Math.floor(rnd()*b.length)],mid=a.clone().add(e).normalize().multiplyScalar(RR*(1.12+a.angleTo(e)*.32));const q=new T.QuadraticBezierCurve3(a.clone().multiplyScalar(RR),mid,e.clone().multiplyScalar(RR));arcs.push(q);sp.add(new T.Line(new T.BufferGeometry().setFromPoints(q.getPoints(50)),new T.LineBasicMaterial({color:GOLD,transparent:true,opacity:.35})))}
 const c=cloud(arcs.length*3,16,.008,.09,(i,u,o)=>{arcs[i%arcs.length].getPoint(u,o.p);o.c.copy(GOLD);o.a=.9*Math.sin(u*Math.PI)});sp.add(c.o);
 draw=t=>{const k=t/LEN;sp.rotation.y=k*TAU;c.up(k*5);g.updateMatrixWorld(true);pins.forEach(p=>{p.getWorldPosition(wp);p.material.opacity=.95*sm(-.2,.5,wp.z)})};
}
window.frame=t=>{draw(t);R.render(sc,cam)};window.frame(0);window.READY=true;
