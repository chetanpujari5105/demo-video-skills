// One-shape film: a single block is on screen from the first frame to the last. It becomes a day, a message, a list, a reminder, the app, a button and the logo.
// One state per line of script.txt. Change a state in ST and the block finds its own way there.
lines(7);
const S=[0,...[2,3,4,5,6,7].map(l=>at(l)-.14)],BL=P.blocks,GR=P.grounds,E0=S[6],NR=nameRow(200,200),WH='#ffffff';
// x y centre, w h size, r corner, d thickness, rx ry lean in radians, z turn, c colour, g background
const ST=[{x:1330,y:560,w:600,h:600,r:130,d:190,rx:.42,ry:-.52,z:0},{x:1300,y:560,w:900,h:400,r:140,d:120,rx:.32,ry:-.36,z:-.05},{x:1330,y:550,w:620,h:760,r:80,d:100,rx:.26,ry:-.50,z:.03},{x:1300,y:570,w:920,h:270,r:135,d:130,rx:.36,ry:.30,z:.04},{x:X,y:640,w:1260,h:690,r:54,d:70,rx:.20,ry:-.16,z:0},{x:X,y:640,w:820,h:290,r:145,d:170,rx:.50,ry:0,z:0}].map((s,i)=>({...s,c:BL[i],g:GR[i]}));
ST.push({x:NR.lx,y:430,w:200,h:200,r:52,d:0,rx:0,ry:0,z:0,c:WH,g:K.brand});
const mv=(t,i)=>i<ST.length-1?(i>4?XIO:BO)(nm(t,S[i]-.24,S[i]+.36)):XIO(nm(t,S[i]-.36,S[i])),state=t=>{let s={...ST[0]};for(let i=1;i<ST.length;i++){const u=mv(t,i);if(u<=0)break;const n=ST[i];for(const k in n)s[k]=typeof n[k]==='string'?mix(s[k],n[k],u):lerp(s[k],n[k],u)}return s};
// a thick rounded block seen at an angle. f paints its front, with 0,0 in the middle
const slab=(s,f)=>{const{w,h,r,d,rx,ry,z}=s,cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry);put(s.x,s.y,s.k||1,()=>{const T=q=>C.transform(cy,sy*sx,0,cx,q*sy,-q*cy*sx),N=Math.max(1,Math.ceil(d/2.5));
 C.save();T(-d/2);C.shadowColor=al(mix(s.g,'#000000',.75),.55);C.shadowBlur=90*SCALE;C.shadowOffsetX=60*SCALE;C.shadowOffsetY=120*SCALE;rr(-w/2+20,-h/2+20,w-40,h-40,r);C.fillStyle=mix(s.c,'#000000',.52);C.fill();C.restore();
 const a=mix(s.c,'#000000',.52),b=mix(s.c,'#000000',.24);for(let i=0;i<N;i++){const u=i/N;C.save();T(-d/2+u*d);rr(-w/2,-h/2,w,h,r);C.fillStyle=grad(-w/2,0,w/2,0,mix(a,b,u),mix(b,s.c,u*.45));C.fill();C.restore()}
 C.save();T(d/2);mark('front',0,0,Math.max(w,h)/2);rr(-w/2,-h/2,w,h,r);C.fillStyle=grad(-w/2,-h/2,w/2,h/2,mix(s.c,WH,.20),s.c,mix(s.c,'#000000',.05));C.fill();rr(-w/2+3,-h/2+3,w-6,h-6,r);C.strokeStyle=grad(0,-h/2,0,h/2,al(WH,.75),al(WH,.05));C.lineWidth=5;C.stroke();rr(-w/2,-h/2,w,h,r);C.clip();f&&f(w,h);C.restore()},z)};
// what the block shows on its front in each state. e is seconds since the state began
const inkOn=c=>on(c),FACE=[
 (e,t)=>{const c=inkOn(BL[0]);rc(-300,-300,600,150,al('#000000',.16));[-120,120].forEach(x=>box(x-14,-330,28,90,14,c));tx(P.day[0],0,60,fit(P.day[0],150,500,850),{a:.5,w:850,c});tx(P.day[1],0,150,50,{a:.5,w:600,c:al(c,.85)})},
 e=>{const c=inkOn(BL[1]);dot(-320,-70,60,WH);tx(P.message[0][0],-320,-48,62,{a:.5,w:800,c:BL[1]});tx(P.message[0],-230,-50,60,{w:800,c});tx(P.message[1],-380,100,fit(P.message[1],78,760,700),{w:700,c})},
 e=>{const c=inkOn(BL[2]);P.list.slice(0,4).forEach((s,i)=>{const u=go(e,.12+i*.09,.35,BO),y=-250+i*160;put(-220,y,u,()=>box(-38,-38,76,76,22,al(c,.16),{line:c,lw:6}));tx(s,-150,y+24,fit(s,70,420,750),{w:750,c,o:go(e,.12+i*.09,.3)})})},
 (e,t)=>{const c=inkOn(BL[3]);put(-340,0,1,()=>{dot(0,0,88,al(WH,.22));icon('bell',0,0,104,c,2.1)},.32*Math.sin(e*26)*Math.exp(-e*2.2));tx(P.reminder[0],-220,0,fit(P.reminder[0],76,620,800),{w:800,c});tx(P.reminder[1],-220,68,46,{w:550,c:al(c,.85)})},
 (e,t)=>{const c=K.ink;lg(-560,-280,60);tx(P.name,-515,-262,50,{w:800,c});const cd=(i,x,y,w,h)=>{const u=BO(nm(e,.25+i*.12,.65+i*.12));put(x+w/2,y+h/2,u,()=>{box(-w/2,-h/2,w,h,40,BL[i+1],{sh:30});const q=inkOn(BL[i+1]);if(i===0){tx(P.message[0],-w/2+44,-20,46,{w:800,c:q});tx(P.message[1],-w/2+44,56,fit(P.message[1],42,w-88,600),{w:600,c:q})}else if(i===1)P.list.slice(0,4).forEach((s,k)=>{box(-w/2+44,-h/2+44+k*108,48,48,14,al(q,.15),{line:q,lw:4});tx(s,-w/2+116,-h/2+84+k*108,fit(s,44,w-160,700),{w:700,c:q})});else{icon('bell',-w/2+80,0,70,q);tx(P.reminder[0],-w/2+144,-2,fit(P.reminder[0],46,w-180,800),{w:800,c:q});tx(P.reminder[1],-w/2+144,46,34,{w:550,c:q})}})};cd(0,-590,-215,660,240);cd(1,100,-215,480,510);cd(2,-590,55,660,240)},
 (e,t)=>{const T=at(6,1),u=go(t,T+.05,.2),c=inkOn(BL[5]),a=P.button[0],b=P.button[1];tx(a,0,34,fit(a,104,700,800),{a:.5,w:800,c,o:1-u,say:0});if(u>0){const f=130,w=wid(b,f,850)+130;put(-w/2+50,0,BO(u),()=>icon('check',0,0,130,c,3.2));tx(b,-w/2+130,46,f,{w:850,c,o:u,say:0})}},
 e=>{const u=go(e,-.22,.2);if(u>0)lg(0,0,144,{o:u})}];
scn(0,E0,t=>{const s=state(t);bg(s.g);glow(X,Y-200,1300,WH,.35);const pr=pressAt(t,at(6,1)+.02),i=S.findLastIndex(a=>t>=a-.05),u=BO(nm(t,.02,.5));if(i===5||t>at(6,1)-.1&&t<S[5]+2)s.d*=1-.72*pr;s.y+=Math.sin(t*1.7)*8*(1-mv(t,6))+pr*34;s.ry+=.05*Math.sin(t*.9)*(1-mv(t,6));if(t<.6)s.k=lerp(.4,1,u);
 slab(s,(w,h)=>{const nx=ST.length-1>i?nm(t,(S[i+1]??1e9)-(i===5?.34:.22),(S[i+1]??1e9)-(i===5?.2:.08)):0;C.save();C.scale(w/ST[i].w,h/ST[i].h);C.globalAlpha*=go(t,i?S[i]-.02:.1,.18)*(1-nx);FACE[i](t-S[i],t);C.restore();if(i===5){const k=nm(t,E0-.18,E0-.02);if(k>0)lg(0,0,144*Math.min(w,h)/200,{o:k})}});
 const l=i+1,side=i<4,o=1-nm(t,(S[i+1]??1e9)-.2,(S[i+1]??1e9)-.06);const f=side?150:fit(VOICE[i].text,130,1500,850);if(i<6)said(t,l,side?120:X,side?600:190,side?Math.min(150,...VOICE[i].text.split(' ').map(q=>fit(q,150,640,850))):f,{a:side?0:.5,w:850,max:side?680:1700,lh:1.02,c:K.ink,o});
 if(i===5&&t<at(6,1)+.9){const m=IO(nm(t,at(6,1)-.55,at(6,1)-.06));hand(lerp(1800,X+190,m),lerp(1100,680,m)+pr*30,pr,1.4)}});
S.slice(1,6).forEach((a,i)=>{cue(a-.02,'whoosh',{i,db:-3});cue(a+.12,i===3?'drop':'pop',{i:i*2})});cue(.12,'drop',{db:-3});cue(S[3]+.18,'ding',{i:5});cue(S[3]+.36,'ding',{i:5,db:-5});[0,1,2].forEach(i=>cue(S[4]+.4+i*.12,'pop',{i:i*3,db:-3}));cue(at(6,1)+.02,'click');cue(at(6,1)+.14,'done');
// ===== End card: the block has just landed where the logo goes
const END=end(7)+1.8;endCard(E0,END,{bg:K.brand,c:WH,mark:0,tag:at(7,2)-E0});
film(END,{music:score(108,S[4],E0,E0)});
