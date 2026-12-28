// Word-swap film: one short line at a time. Words push each other out, and the full stop of a word swells into the next colour. Music-led, no voice.
// b(8) is the moment of beat 8. Changing BPM re-times the whole film.
const BPM=112,b=n=>n*60/BPM,F=(t,c,l=.6)=>{bg(c);glow(300,120,1300,'#ffffff',l);glow(1750,1050,1100,mix(c,K.brand,.5),.35)};
// a new background grows out of a point, usually a full stop. u 0-1
const burst=(t,a,x,y,r0,paint,d=.46)=>{const u=XIO(nm(t,a,a+d));if(t<a)return;const r=lerp(r0,Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+20,u);C.save();mark('burst',x,y,r);C.beginPath();C.arc(x,y,r,0,6.2832);C.clip();paint();C.restore()};
// big words on one spot: each new one pushes the last one up and away. list = [[word, time], ...]
const push=(t,list,x,y,f,c,out=1e9)=>list.forEach(([s,a],i)=>{const z=list[i+1]?.[1]??out,u=BO(nm(t,a-.08,a+.26)),v=EO(nm(t,z-.08,z+.22));if(t<a-.08||v>=1)return;put(x,y+(1-u)*f*1.1-v*f*1.25,lerp(.86,1,u)*(1-.35*v),()=>tx(s,0,f*.35,f,{a:.5,w:850,c}),0,(1-v)*nm(t,a-.08,a))});
const stopOf=(s,x,y,f)=>[x+wid(s,f,850)/2-f*.13,y+f*.35-f*.075];  // where the full stop of a centred word is

// ===== 1 · The problem: a plain line, then the word in the pill drains away (beats 0-7)
const f1=118,L1=P.open;
scn(0,b(7.6),t=>{F(t,K.paper);const o=0,z=1+.05*nm(t,0,b(7));put(X,Y-20,z,()=>{flow(t,beat(L1[0],b(.4),.13),0,-60,f1,{w:780});const w1=wid(L1[1],f1+16,820),pf=f1+16,pw=wid(L1[2],pf,820)+120,x0=-(w1+40+pw)/2;flow(t,beat(L1[1],b(3),.13),x0,120,pf,{a:0,w:820});
  const u=BO(nm(t,b(4)-.06,b(4)+.32)),d=IO(nm(t,b(4.7),b(6.2)));put(x0+w1+40+pw/2,74,u,()=>{const l=-pw/2,h=172;box(l,-h/2,pw,h,h/2,mix(K.brand,'#ffffff',.72));clip(l,-h/2,pw,h,h/2,()=>{rc(l,-h/2,pw*(1-d),h,K.brand);mark('drain',l+pw*(1-d),0)});tx(L1[2],0,46,pf,{a:.5,w:820,c:on(K.brand)})})})});
L1[0].split(' ').forEach((_,i)=>cue(b(.4)+i*.13,'word',{i}));L1[1].split(' ').forEach((_,i)=>cue(b(3)+i*.13,'word',{i:i+2}));cue(b(4)+.08,'pop',{i:4});cue(b(6.1),'swipe',{db:-4});

// ===== 2 · The tiring part: orders push each other out, papers fly past (beats 7-12.5)
const loop=P.loop.map((s,i)=>[s,b(7.4+i*1.6)]),A2=b(7),Z2=b(7.4+P.loop.length*1.6);
scn(A2,Z2+.5,t=>burst(t,A2,X+300,Y+80,90,()=>{F(t,K.brand,.22);for(let i=0;i<14;i++){const s=.5+hash(i)*.7,x=((hash(i,2)*2600+(t-A2)*-900*s)%2700+2700)%2700-400,y=80+hash(i,5)*920,c=i%4===0?K.accent:mix(K.brand,'#ffffff',.82);put(x,y,s,()=>{box(-120,-80,240,160,20,c);for(let k=0;k<3;k++)box(-90,-46+k*38,[170,120,150][(i+k)%3],16,8,mix(c,K.brand,.35))},(hash(i,7)-.5)*.9+Math.sin(t*2+i)*.1,.55)}
 push(t,loop,X,Y,280,on(K.brand),Z2+1)}));
cue(A2+.2,'whoosh');loop.forEach(([,a],i)=>cue(a+.03,'drop',{db:-3+i}));

// ===== 3 · How it works now: type, tap, done (beats 12.2-21)
const [w1,w2,w3]=P.steps,T1=Z2+b(.2),T2=T1+b(3),T3=T2+b(3),stp=stopOf(P.loop.at(-1),X,Y,280),SY=250;
scn(Z2,T3+.5,t=>burst(t,Z2,...stp,30,()=>{F(t,K.paper);push(t,[[w1,T1],[w2,T2]],X,SY,250,K.ink,T3);const u=EO(nm(t,T1+.05,T1+.6)),tp=nm(t,T1+b(.7),T2-.15),dn=go(t,T2+b(1.1),.4);
  C.save();C.beginPath();C.rect(0,400,W,H);C.clip();win(X,lerp(1500,930,u)-16*nm(t,T1,T3),1.28,{add:go(t,T1+b(.5),.4),text:typed(P.screen.added[1],t,T1+b(.8),T2-.15),addDone:dn});C.restore();const cx=lerp(1700,650,IO(nm(t,T2-.1,T2+b(1)))),cy=lerp(1050,704,IO(nm(t,T2-.1,T2+b(1))));ripple(t,T2+b(1.1),650,690,K.brand);if(t>T2-.1)hand(cx,cy,pressAt(t,T2+b(1.1)),1.2)}));
cue(Z2+.24,'whoosh');cue(T1,'drop');cue(T2,'drop',{db:-1});keys(P.screen.added[1],T1+b(.8),T2-.15);cue(T2+b(1.1),'click');cue(T2+b(1.1)+.14,'ding');
// the last word fills the screen with colour
const Z3=T3+b(4);scn(T3-.1,Z3+.5,t=>burst(t,T3-.1,650,690,40,()=>{F(t,K.accent,.35);for(let i=0;i<8;i++){const a=i/8*6.2832+.3,u=BO(nm(t,T3+.08+i*.03,T3+.5+i*.03)),r=lerp(200,1,0)+0;put(X+Math.cos(a)*lerp(200,720,u),Y+Math.sin(a)*lerp(100,400,u)+10*Math.sin(t*2+i),lerp(.4,1,u),()=>{box(-130,-58,260,116,30,'#ffffff',{sh:34});box(-104,-26,52,52,16,K.brand);icon('check',-78,0,32,on(K.brand),3);box(-34,-22,130,16,8,mix(K.brand,'#ffffff',.7));box(-34,8,90,14,7,mix(K.brand,'#ffffff',.85))},(hash(i)-.5)*.5,u)}
 const u=spring(t-T3,2.4,6);put(X,Y,lerp(.5,1,u)*(1+.04*nm(t,T3,Z3)),()=>tx(w3,0,130,370,{a:.5,w:900}))},.4));
cue(T3+.02,'slam',{db:-3});cue(T3+.2,'confetti');

// ===== 4 · Both screens (beats)
const Z4=Z3+b(5);scn(Z3,Z4+.5,t=>burst(t,Z3,...stopOf(w3,X,Y+20,370),40,()=>{F(t,K.paper);flow(t,beat(P.both,Z3+b(.5),.12),X,210,130,{w:820});const u=EX(nm(t,Z3+.15,Z3+.9)),v=EX(nm(t,Z3+.3,Z3+1.05)),d=go(t,Z3+b(2.6),.4);win(X-190,lerp(1500,690,u),.86,{done:[d]});phone(X+560,lerp(1700,690,v),.78,{done:[d]});ripple(t,Z3+b(2.6),X+470,560,K.brand);
 const m=IO(nm(t,Z3+b(1.4),Z3+b(2.5)));if(t>Z3+b(1.3))hand(lerp(1900,X+468,m),lerp(1100,566,m),pressAt(t,Z3+b(2.6)),1.1)}));
cue(Z3+.25,'whoosh',{i:1});P.both.split(' ').forEach((_,i)=>cue(Z3+b(.5)+i*.12,'word',{i}));cue(Z3+b(2.6),'click');cue(Z3+b(2.6)+.12,'ding',{i:4});

// ===== 5 · End card
const E0=Z4,EN=E0+b(7.5);scn(E0,E0+.5,t=>burst(t,E0,stopOf(P.both,X,170,130)[0],240,20,()=>F(t,K.brand,.22)));
endCard(E0+.42,EN,{bg:t=>F(t,K.brand,.22),c:on(K.brand)});cue(E0+.2,'whoosh');
film(EN,{music:{bpm:BPM,offset:0,drop:A2,stop:E0,hit:E0+.42}});
