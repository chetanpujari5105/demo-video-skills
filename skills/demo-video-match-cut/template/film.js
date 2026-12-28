// Match-cut film: two round things stay in exactly the same place while the picture around them changes. Line 1 of script.txt is said over two dots,
// lines 2 to 4 over a pair each, line 5 loses one, line 6 is the product, line 7 shows it working, line 8 is the end card.
lines(8);
const A=[610,640],B=[1310,640],RD=196,G=P.grounds,S=[0,...[2,3,4].map(l=>at(l)-.12),at(5)-.12,at(6)-.12,at(7)-.12,at(8)-.1];
// your own photo, turned and scaled so its two points land on A and B
const match=(i,z)=>{const p=P.pictures[i],im=IM['p'+i],k=Math.hypot(B[0]-A[0],B[1]-A[1])/Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1]),r=Math.atan2(B[1]-A[1],B[0]-A[0])-Math.atan2(p.b[1]-p.a[1],p.b[0]-p.a[0]);put(...A,k,()=>C.drawImage(im,-p.a[0],-p.a[1]),r)};
const L=(pts,c,w)=>{C.strokeStyle=c;C.lineWidth=w;C.lineCap=C.lineJoin='round';C.beginPath();pts.forEach((p,i)=>i?C.lineTo(...p):C.moveTo(...p));C.stroke()},curve=(d,c,w,fill)=>{const p=new Path2D(d);C.lineCap=C.lineJoin='round';if(fill){C.fillStyle=fill;C.fill(p)}if(c){C.strokeStyle=c;C.lineWidth=w;C.stroke(p)}};
const wheel=([x,y],t,c,r=RD,n=12)=>put(x,y,1,()=>{for(let i=0;i<n;i++){const a=i/n*6.2832;ln(Math.cos(a)*18,Math.sin(a)*18,Math.cos(a)*(r-20),Math.sin(a)*(r-20),al(c,.8),3)}circ(0,0,r-14,c,28);circ(0,0,r-34,al('#ffffff',.9),7);dot(0,0,26,c)},t);
// the drawn pairs. Each one gets the time and the ink colour, and puts something round on A and on B. u 0-1 is how far the rest of the picture has grown
const DRAW={
 bike:(t,c,u)=>{for(let i=0;i<7;i++)rc(((i*340-t*760)%2380+2380)%2380-240,850,190,12,al(c,.22));const w=t*6;wheel(A,w,c);wheel(B,w,c);const f=K.brand,p=[930,650],s=[838,392],h=[1192,384];C.globalAlpha=u;L([A,p,s,A],f,20);L([s,h,p],f,20);L([h,[1168,318],[1218,300],[1262,322]],c,18);L([h,B],f,20);L([s,[822,344]],c,16);curve('M758 336h118c22 0 22 22 0 22-50 0-70 20-104 18s-34-40-14-40z',0,0,c);put(...p,1,()=>{circ(0,0,46,c,12);L([[0,0],[0,86]],c,14);L([[-32,88],[32,88]],c,14)},w*.6)},
 scooter:(t,c,u)=>{wheel(A,t*6,c,150,8);wheel(B,t*6,c,150,8);C.globalAlpha=u;L([[A[0],A[1]-10],[A[0]+190,A[1]-10],[B[0]-150,B[1]-10],[B[0]-40,160],[B[0]-120,140]],K.brand,34)},
 glasses:(t,c,u)=>{for(const[p,s]of[[A,-1],[B,1]]){dot(...p,RD,'#ffffff');C.save();C.beginPath();C.arc(...p,RD-16,0,6.2832);C.clip();rc(p[0]-RD,p[1]-RD,RD*2,RD*2,mix(G[1],'#ffffff',.72));const x=p[0]-420+((t*300)%900);L([[x,p[1]+260],[x+240,p[1]-260]],'#ffffffcc',56);L([[x+96,p[1]+260],[x+336,p[1]-260]],'#ffffffaa',20);C.restore();circ(...p,RD-14,c,28);C.globalAlpha=u;L([[p[0]+s*(RD-20),p[1]-46],[p[0]+s*(RD+130*u),p[1]-120],[p[0]+s*(RD+260*u),p[1]-96]],c,28);C.globalAlpha=1}C.globalAlpha=u;curve(`M${A[0]+RD-16} ${A[1]-30}Q${X} ${A[1]-130} ${B[0]-RD+16} ${B[1]-30}`,c,28)},
 headphones:(t,c,u)=>{C.globalAlpha=u;curve(`M${A[0]} ${A[1]-60}C${A[0]} 250 ${B[0]} 250 ${B[0]} ${B[1]-60}`,c,44);C.globalAlpha=1;for(const[p,s]of[[A,-1],[B,1]]){const k=1+.035*Math.sin(t*12.5);put(...p,k,()=>{dot(0,0,RD,c);dot(0,0,RD-30,K.brand);circ(0,0,RD-74,al('#ffffff',.5),7);circ(0,0,RD-110,al('#ffffff',.8),7);dot(0,0,40,'#ffffff')});for(let i=0;i<3;i++){const q=(t*1.4+i/3)%1;circ(...p,RD+20+q*170,al(c,(1-q)*.5*u),9,s>0?-.7:2.44,s>0?.7:3.84)}}for(let i=0;i<9;i++){const h=40+150*Math.abs(Math.sin(t*7+i*1.7))*u;box(X-148+i*34,A[1]-h/2,18,h,9,c)}},
 cassette:(t,c,u)=>{C.globalAlpha=u;box(300,330,1320,640,56,c);box(350,380,1220,440,30,'#ffffff');rc(350,440,1220,24,K.brand);box(460,520,1000,240,120,mix(c,'#ffffff',.12));C.globalAlpha=1;wheel(A,-t*3,mix(c,'#ffffff',.2),110,6);wheel(B,-t*3,mix(c,'#ffffff',.2),110,6)},
 cherries:(t,c,u)=>{const s=.02*Math.sin(t*3);C.globalAlpha=u;curve(`M${A[0]} ${A[1]-150}C${A[0]+40} 300 860 220 ${X} 170C1060 220 ${B[0]-40} 300 ${B[0]} ${B[1]-150}`,'#2d7d46',18);curve('M960 170c90-110 250-90 300-20-90 70-230 90-300 20z',0,0,'#36a15a');C.globalAlpha=1;for(const p of[A,B]){dot(...p,RD,'#e5264c');circ(p[0]-10,p[1]-10,RD-60,'#ffffff88',16,3.6,4.6)}}};
const line=(t,l,o={})=>said(t,l,X,o.y||230,o.f||fit(VOICE[l-1].text,132,1640,800),{w:800,max:1700,c:o.c||K.ink,...o});

// ===== 1 · Two dots drop in, and stay
scn(0,S[1],t=>{bg(G[0]);line(t,1);[[A,at(1,1)+.2],[B,at(1,-1)-.05]].forEach(([p,a],i)=>{const u=nm(t,a-.3,a),y=t<a?lerp(-260,p[1],IN(u)):p[1]-90*Math.abs(Math.sin(nm(t,a,a+.5)*6.2832))*(1-nm(t,a,a+.5)),q=pressAt(t,a+.03);if(t>a-.3)put(p[0],y,1,()=>{C.scale(1+q*.14,1-q*.16);dot(0,0,RD,K.ink)})})});
cue(at(1,1)+.2,'drop',{pan:-.4});cue(at(1,-1)-.05,'drop',{pan:.4});
// ===== 2 to 4 · A pair for each line, cut on the word
[2,3,4].forEach((l,i)=>{const a=S[l-1],b=S[l];scn(a,b,t=>{bg(G[i+1]);if(P.pictures?.[i]){match(i);rc(0,0,W,360,al(G[i+1],.0))}else{C.save();DRAW[P.pairs[i]](t,K.ink,BO(nm(t,a,a+.32)));C.restore()}const v=VOICE[l-1].text,f=fit(v,132,1640,800);if(P.pictures?.[i]){const w=wid(v,f,800)+90;box(X-w/2,96,w,f*1.35,40,G[i+1])}line(t,l,{y:P.pictures?.[i]?96+f:l===4||l===2?200:260})});cue(a+.04,'slam',{db:-7});cue(a+.06,'pop',{i:i*3})});
// ===== 5 · One of them is missing
scn(S[4],S[5],t=>{const a=S[4],g=mix(K.ink,'#ffffff',.06);bg(g);const o=IO(nm(t,at(5,5)-.1,at(5,5)+.5));dot(...A,RD,G[0]);put(...B,1,()=>{dot(0,0,RD*(1-o)*.999,G[0]);C.setLineDash([26,30]);circ(0,0,RD-6,al('#ffffff',.55*o),8)},t*.25);line(t,5,{c:'#ffffff'})});
cue(S[4]+.04,'bloom',{db:-4});cue(at(5,5)+.2,'swipe',{db:-3});
// ===== 6 · The product takes the empty place
scn(S[5],S[6],t=>{const u=BO(nm(t,at(6,2)-.12,at(6,2)+.3)),j=XIO(nm(t,at(6,-1)+.35,at(6,-1)+.95));bg(mix(mix(K.ink,'#ffffff',.06),K.brand,go(t,at(6,2)-.1,.35)));const ax=lerp(A[0],X-150,j),bx=lerp(B[0],X+150,j);dot(ax,A[1],RD,G[0]);C.setLineDash([26,30]);circ(...B,RD-6,al('#ffffff',.55*(1-u)),8);C.setLineDash([]);put(bx,B[1],u,()=>{dot(0,0,RD,'#ffffff');lg(0,0,RD*1.15)},(1-u)*-1.2);line(t,6,{c:'#ffffff',f:fit(VOICE[5].text,190,1640,850),w:850,y:270})});
cue(at(6,2)+.05,'drop');cue(at(6,2)+.2,'ding');cue(at(6,-1)+.8,'pop',{i:4});
// ===== 7 · You think it, it keeps it: the same two places, now you and the product
scn(S[6],S[7],t=>{const a=S[6],th=P.screen.added[1],b=at(7,4)-.05,fly=IO(nm(t,b-.35,b+.12)),in_=XIO(nm(t,a-.05,a+.45));bg(K.paper);glow(300,200,900,'#ffffff',.9);const ax=lerp(X-150,A[0]-120,in_),wx=lerp(X+150,1360,in_);dot(ax,A[1],RD*.9,G[0]);const lk=[.5,-.6*(1-fly)];for(const s of[-1,1]){dot(ax+s*52+lk[0]*22,A[1]-10+lk[1]*24,25,K.ink)}curve(`M${ax-34} ${A[1]+62}q46 ${30+18*fly} 92 0`,K.ink,12);
 put(wx,650,lerp(.3,.80,in_),()=>{C.translate(-X,-Y);win(X,Y,1,{add:go(t,b+.05,.35)})},0,in_);
 const w=wid(th,44,750)+130,px=kf(t,[[0,ax+40],[b-.35,ax+40],[b+.12,wx+60,IO]]),py=lerp(330,560,fly)-150*Math.sin(Math.PI*fly),u=BO(nm(t,at(7,2)-.1,at(7,2)+.25));if(t<b+.14)put(px,py,u*lerp(1,.8,fly),()=>{box(-w/2,-48,w,96,48,'#ffffff',{sh:40});icon(P.screen.added[0],-w/2+56,0,44,K.brand,2.4);tx(th,-w/2+96,15,44,{say:0})});if(fly<=0&&u>0){dot(ax+30,418,13*u,'#ffffff');dot(ax+16,446,8*u,'#ffffff')}line(t,7,{y:190,f:fit(VOICE[6].text,120,1500,800)})});
cue(S[6]+.15,'whoosh');cue(at(7,2)+.05,'pop');cue(at(7,4)-.2,'swipe');cue(at(7,4)+.1,'ding',{i:4});
// ===== 8 · End card
const E0=S[7],END=end(8)+1.6;endCard(E0,END,{bg:t=>{bg(K.brand);glow(300,0,1200,'#ffffff',.25)},c:'#ffffff',tag:at(8,2)-E0});
film(END,{music:score(104,at(6,2),S[7],E0)});
