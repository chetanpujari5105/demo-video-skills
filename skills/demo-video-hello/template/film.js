// Hello film: the screen is a row of columns, one letter each. They squeeze, breathe and turn from a greeting into the product's name, then into rows of words. No voice.
const BPM=112.5,b=n=>n*60/BPM,PA=K.paper,INKS=[K.brand,K.ink,K.accent,PA],tone=i=>INKS[(i%4+4)%4];
// ===== 1 and 2 · A greeting in columns, squeezed out by the name (beats 0-12)
const HI=[...P.hello].filter(c=>c.trim()),NM=[...P.name].filter(c=>c.trim()),hiAt=i=>b(.5+i*.75),SW=b(6),nmAt=i=>SW+.05+i*Math.min(.09,.9/NM.length),RW=b(11.4);
const cols=t=>[...HI.map((c,i)=>({c,k:i,w:EO(nm(t,hiAt(i)-.05,hiAt(i)+.35))*(1+.55*Math.sin(t*3.4-i*.95)*nm(t,b(3.6),b(4.4)))*(1-IO(nm(t,SW+i*.07,SW+.4+i*.07)))})),...NM.map((c,i)=>({c,k:i+HI.length,w:EO(nm(t,nmAt(i),nmAt(i)+.45))*(1+.30*Math.sin(t*3-i*.8)*nm(t,SW+1.2,SW+1.7)*(1-nm(t,RW-.5,RW)))}))];
scn(0,RW+b(2.4),t=>{bg(PA);const L=cols(t),s=L.reduce((a,v)=>a+v.w,0);if(s<=0)return;let x=0;L.forEach(v=>{const w=v.w/Math.max(s,.98)*W;if(w>.5){const c=tone(v.k);C.save();C.beginPath();C.rect(x,0,w+1,H);C.clip();rc(x,0,w+1,H,c);const f=Math.min(w*1.18,fit(v.c,900,w*.80,900));mark('col'+v.k,x+w/2,Y,w/2);tx(v.c,x+w/2,Y+f*.355,f,{a:.5,w:900,c:on(c),say:0});C.restore()}x+=w})});
HI.forEach((_,i)=>cue(hiAt(i)+.05,'drop',{i:i*2,db:-3,pan:(i/(HI.length-1||1)-.5)*.8}));cue(SW+.15,'whoosh');NM.forEach((_,i)=>i%2||cue(nmAt(i)+.12,'tick',{i}));cue(SW+.9,'bloom',{db:-4});
// ===== 3 · What it is for: rows of words that run against each other. One at a time is solid (beats 12-)
const TI=P.things,n=TI.length,RH=H/n,ON=i=>RW+b(2)+i*b(1.6),PL=ON(n)+b(.4);
scn(RW,PL+b(1.6),(t,q)=>{const z=XIO(nm(t,PL,PL+.5)),act=TI.findLastIndex((_,i)=>q>=ON(i)),f=RH*.62;TI.forEach((v,i)=>{const u=EX(nm(t,RW+i*b(.4),RW+i*b(.4)+.5)),d=i%2?-1:1,h=lerp(RH,300/n,z),y=lerp(i*RH,Y-150+i*300/n,z),c=mix(tone(i),K.brand,z),me=i===act;if(u<=0)return;C.save();C.translate(d*W*(1-u),0);mark('row'+i,X,y);C.beginPath();C.rect(0,y,W,h+1);C.clip();rc(0,y,W,h+1,c);C.globalAlpha=1-nm(z,0,.35);
  const w=wid(v[1],f,900)+f*1.9,sh=((d*(t-RW)*150)%w+w)%w,fg=on(tone(i)),k=me?BO(nm(t,ON(i)-.04,ON(i)+.3)):0;for(let x=sh-w;x<W;x+=w){const cy=y+h/2;icon(v[0],x+f*.5,cy,f*.72*(1+.15*k),me?fg:al(fg,.26),2.2);tx(v[1],x+f*1.05,cy+f*.35,f,{w:900,c:me?fg:al(fg,.26),say:0})}C.restore()})});
TI.forEach((_,i)=>{cue(RW+i*b(.4)+.12,'swipe',{i,db:-3,pan:i%2?-.5:.5});cue(ON(i)+.02,'pop',{i:i*3})});
// ===== 4 · The rows close into one bar, and the bar opens into the end card
const ED=PL+b(5.2);
scn(PL,ED+.05,t=>{const z=XIO(nm(t,PL,PL+.5)),o=XIO(nm(t,ED-.45,ED));if(z>=1){bg(PA);const w=lerp(W,1640,EO(nm(t,PL+.5,PL+.9))),W2=lerp(w,W+40,o),H2=lerp(300,H+40,o);box(X-W2/2,Y-H2/2,W2,H2,lerp(lerp(0,90,nm(t,PL+.5,PL+.8)),0,o),K.brand);mark('bar',X+W2/2,Y-H2/2)}else{rc(0,0,W,lerp(0,Y-150,z),PA);rc(0,lerp(H,Y+150,z),W,H,PA)}flow(t,beat(P.place,PL+.55,.16),X,Y+52,fit(P.place,150,1440,880),{w:880,c:on(K.brand),max:2000,out:ED-.4})});
cue(PL+.25,'whoosh',{i:1});P.place.split(' ').forEach((_,i)=>cue(PL+.58+i*.16,'word',{i}));cue(ED-.15,'rise',{db:-3});
endCard(ED,ED+b(7),{bg:K.brand,c:on(K.brand)});
film(ED+b(7),{music:{bpm:BPM,offset:0,drop:SW,stop:ED-b(1),hit:ED}});
