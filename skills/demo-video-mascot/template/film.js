// Mascot film: the app's own tile grows eyes and feet. Everything lands on its head, it shakes it off, and the lot marches in line behind it. No voice.
const BPM=108,b=n=>n*60/BPM,BC=K.brand,G=880,TS=112,IT=P.pile,N=IT.length;
const TC=['#ff8a4c','#36c6a0','#ff5f7e','#4da3ff','#ffc531','#9b7bff'],tile=(i,x,y,s=1,r=0,a=1)=>put(x,y,s,()=>{box(-TS/2,-TS/2,TS,TS,30,TC[i%6],{sh:22,shc:al(TC[i%6],.45)});icon(IT[i],0,0,60,'#ffffff',2.2)},r,a);
// the tile that is alive. x,y is the ground under its feet. look -1 to 1, open eyelids, sq pressed flat, walk a phase, up feet off the ground, logo 0-1 closes the eyes into the mark
const buddy=(x,y,s,o={})=>{const{look=[0,0],open=1,sq=0,walk=null,logo=0,rot=0}=o;put(x,y,s,()=>{for(const k of[-1,1]){const p=walk===null?0:Math.max(0,Math.sin(walk+(k>0?Math.PI:0)));box(k*46-27+(walk===null?0:16*Math.cos(walk+(k>0?Math.PI:0))),-30-26*p,54,30,15,mix(BC,'#000000',.38))}
 C.translate(0,-22);C.scale(1+sq*.45,1-sq);const g=grad(0,-220,0,0,mix(BC,'#ffffff',.20),BC);box(-112,-220,224,220,66,g,{sh:40,shc:al(BC,.35)});const e=1-nm(logo,0,.4),m=nm(logo,.4,1);if(e>0)for(const k of[-1,1]){const ex=k*42+look[0]*20,ey=-122+look[1]*20,h=34*Math.max(.07,open*e);C.save();C.beginPath();C.ellipse(ex,ey,26,h,0,0,6.2832);C.fillStyle='#ffffff';C.fill();C.clip();dot(ex+look[0]*10,ey+look[1]*13,15,K.ink);C.restore()}if(m>0){const q=BO(m);box(-74*q,-110-74*q,148*q,148*q,42*q,'#ffffff');lg(0,-110,112*q)}},rot)};
const blink=(t,...a)=>1-Math.max(0,...a.map(v=>pressAt(t,v)));
const land=(t,move)=>{C.fillStyle=grad(0,0,0,H,K.paper,mix(BC,'#ffffff',.80));C.fillRect(0,0,W,H);rc(0,G,W,H-G,mix(BC,'#ffffff',.62));for(let i=0;i<14;i++){const x=(((i*170-move)%2380)+2380)%2380-200;box(x,G+58+44*(i%3),90,12,6,mix(BC,'#ffffff',.42));mark('dash'+i,x,G+58)}};
// ===== the moments
const DROP=i=>b(1.6+i*.85),SHK=DROP(N)+b(1.3),GO=SHK+b(1),ARR=GO+b(2.6),JMP=ARR+b(4),HOP=i=>JMP+i*b(.4),BIG=HOP(N)+b(1),E0=BIG+b(1.5),X0=560,X1=1560;
const press=t=>{let s=0;for(let i=0;i<N;i++)s+=.055*go(t,DROP(i),.12)+.09*pressAt(t,DROP(i)+.06);return s*(1-nm(t,SHK,SHK+.15))},head=t=>G-22-220*(1-press(t));
const bx=t=>{const s=t>SHK&&t<GO?18*Math.sin((t-SHK)*42)*(1-nm(t,SHK,GO)):0;return lerp(lerp(X0,X1,SI(nm(t,GO,ARR))),X,IO(nm(t,HOP(N-1),BIG)))+s},walks=t=>t>GO&&t<JMP;
const spotOf=k=>X1-230-k*(Math.min(170,1060/N)),place=(i,t)=>{ // where icon i is: falling, on the pile, thrown, in line, jumping in
 const y0=head(t)-TS*(i+.5),sway=Math.sin(t*3.1)*.7*i*i,u=nm(t,DROP(i)-.36,DROP(i));if(t<SHK)return[X0+sway,lerp(-140,y0,u*u),.02*sway*.5,1];
 const v=nm(t,SHK+.05,SHK+.05+b(1.8)+i*.05),yp=head(SHK)-TS*(i+.5),hop=t>ARR-.2&&t<HOP(i)?Math.abs(Math.sin((t-ARR-i*.07)*Math.PI*BPM/120))*46*nm(t,ARR-.2,ARR+.2):0,w=nm(t,HOP(i),HOP(i)+b(.7));const x=lerp(X0,spotOf(i),v),y=lerp(yp,G-TS/2,v*v)-Math.sin(Math.PI*v)*150*(1+(i%3)*.4)-hop;if(w<=0)return[x,y,v<1?v*6.2832*(i%2?1:-1):0,1];
 return[lerp(x,bx(t),w),lerp(y,G-170,w)-Math.sin(Math.PI*w)*330,w*3,1-.75*nm(w,.6,1)]};
scn(0,E0+.1,t=>{const mv=t<ARR?0:(t-ARR)*300-Math.max(0,t-JMP)*300;land(t,mv+260*SI(nm(t,GO,ARR)));const grow=IT.reduce((s,_,i)=>s+.05*go(t,HOP(i)+b(.7),.2)+.07*pressAt(t,HOP(i)+b(.7)+.05),1),z=XIO(nm(t,E0-.42,E0+.05)),up=nm(t,DROP(0)-.5,DROP(0)),bs=lerp(grow,13,z);
 const out=i=>t>=HOP(i)+b(.7);if(t>=GO-.4)IT.forEach((_,i)=>{if(!out(i)){const[x,y,r,s]=place(i,t);tile(i,x,y,s,r)}});
 const lk=t<GO?kf(t,[[0,[0,0]],[b(.9),[0,0]],[DROP(0),[0,-1],IO],[DROP(N-1),[.1,-1]],[DROP(N-1)+b(.7),[.7,.1],IO],[SHK,[0,.6],IO],[GO,[1,0],IO]]):kf(t,[[GO,[1,0]],[ARR,[1,0]],[ARR+b(.8),[-1,-.1],IO],[ARR+b(2),[-1,-.1]],[ARR+b(2.7),[1,0],IO],[JMP,[-.8,-.5],IO],[BIG-b(.7),[0,-.6],IO],[BIG-.1,[0,0],IO]]);
 buddy(bx(t),lerp(G,G+1300,z),bs*BO(nm(t,.05,.5)),{look:lk,sq:press(t)+.05*Math.sin(t*2.6)*.3,open:t<b(.9)?.06+.94*go(t,b(.75),.2):blink(t,b(1.25),DROP(2)+.2,ARR+b(2.7),BIG-b(.5)),walk:walks(t)?(t-GO)*Math.PI*BPM/60:null,logo:nm(t,BIG-.05,BIG+.45),rot:t>SHK&&t<GO?.05*Math.sin((t-SHK)*42):0});
 if(t<GO-.4)IT.forEach((_,i)=>{if(t>DROP(i)-.4){const[x,y,r,s]=place(i,t);tile(i,x,y,s,r)}});
 const T0={w:800,c:K.ink};flow(t,beat(P.ask,b(2.2),.24),960,Y-60,fit(P.ask,120,1500,800),{...T0,a:0,max:800,out:SHK-.05});flow(t,beat(P.turn,GO+b(1.4),.2),X,300,fit(P.turn,170,1500,850),{...T0,w:850,out:JMP-.1});flow(t,beat(P.now,JMP+b(.5),.2),X,250,fit(P.now,150,1560,850),{...T0,w:850,out:E0-.42})});
cue(.25,'pop');cue(b(1.25),'tick');P.ask.split(' ').forEach((_,i)=>cue(b(2.2)+i*.24,'word',{i,db:-4}));IT.forEach((_,i)=>cue(DROP(i),'drop',{i,db:-3}));for(let i=0;i<5;i++)cue(SHK+.06+i*.10,'tick',{i:i%2,db:-2});cue(SHK+.3,'whoosh');IT.forEach((_,i)=>cue(SHK+.05+b(1.8)+i*.05,'pop',{i:i*2,db:-4,pan:-.6+i*.15}));
for(let i=0;i<3;i++)cue(ARR+b(1+i),'key',{i,db:3});IT.forEach((_,i)=>{cue(HOP(i)+.05,'swipe',{i,db:-6});cue(HOP(i)+b(.7),'pop',{i:i*2})});cue(BIG+.2,'ding');cue(E0-.1,'whoosh',{i:1});
endCard(E0,E0+b(7),{bg:mix(BC,'#ffffff',.04),c:on(BC)});
film(E0+b(7),{music:{bpm:BPM,offset:0,drop:GO,stop:BIG-b(1),hit:E0}});
