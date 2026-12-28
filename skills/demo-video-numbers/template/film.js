// Numbers film: a hundred small cards in real 3D. They stand as the number 100, fall over, line up, step aside for one of them, and end as a 1.
// Line 1 of script.txt: the big number. 2: it falls. 3: the cards line up behind the logo. 4: one is found. 5: the others keep moving round it. 6: they become the 1. Then the end card.
lines(6);
const BR=K.brand,AC=K.accent,INK=K.ink,PA=K.paper,N=100,S=[0,...[2,3,4,5,6].map(l=>at(l)-.14)],E0=end(6)+.9;
const R=room({env:.7,key:2.3,at:[-5,10,8],soft:1.5,span:10});wedge(R,.20);
// where the cards go to spell something: the letters are drawn small, then filled with a grid of exactly N places
const spell=(s,wide,hgt)=>{const w=320,h=200,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true}),f=Math.min(230,230*300/(wid(s,230,900,'Figtree',0)));g.font=`900 ${f}px Figtree`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+f*.04);const d=g.getImageData(0,0,w,h).data,ins=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(Math.floor(y)*w+Math.floor(x))*4+3]>120;let best=[],q=20;for(;q>3;q-=.25){best=[];for(let y=q/2;y<h;y+=q)for(let x=q/2+(w%q)/2;x<w;x+=q)if(ins(x,y))best.push([x,y]);if(best.length>=N)break}const keep=best.map((p,i)=>[p,hash(i,77)]).sort((a,b)=>b[1]-a[1]).slice(0,N).map(p=>p[0]);const xs=keep.map(p=>p[0]),ys=keep.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(wide/(x1-x0),hgt/(y1-y0));return{k:q*k,at:keep.map(p=>[(p[0]-(x0+x1)/2)*k,(y1-p[1])*k])}};
const BIG=spell(P.count,8.6,3.7),ONE=spell(P.one,2.6,4.2);
const TONE=['#ffffff',mix(BR,'#ffffff',.72),mix(BR,'#ffffff',.45),mix(BR,'#ffffff',.86),BR],HIT=47,cards=Array.from({length:N},(_,i)=>{const c=i===HIT?AC:TONE[Math.floor(hash(i,4)*5)],b=plate(1,1,.16,.14,mat(c,{rough:.42,coat:.45}),.03),f=face(.9,.9,(w,h)=>{const s=P.notes[i%P.notes.length];tx(s,w/2,h*.42,fit(s,h*.24,w*.86,800),{a:.5,w:800,c:on(c)==='#ffffff'?'#ffffff':INK,say:0});rc(w*.12,h*.58,w*.76,h*.05,al(on(c)==='#ffffff'?'#ffffff':INK,.35));rc(w*.12,h*.72,w*.5,h*.05,al(on(c)==='#ffffff'?'#ffffff':INK,.35))},{px:120,rough:.5});f.position.z=.083;const g=group(b,f);R.add(g);return g});
const hitF=cards[HIT].children[1];paint(hitF,(w,h)=>{icon('note',w*.2,h*.22,h*.22,INK,2.6)});
const wideHit=group(plate(4.2,1.7,.18,.22,mat(AC,{rough:.4,coat:.5})),face(4.0,1.5,(w,h)=>{icon('note',h*.36,h*.36,h*.34,INK,2.4);tx(P.hit[0],h*.66,h*.46,fit(P.hit[0],h*.29,w-h*.8,850),{w:850,c:INK,say:0});tx(P.hit[1],h*.16,h*.82,fit(P.hit[1],h*.2,w-h*.4,600),{w:600,c:al(INK,.75),say:0})},{px:240,lit:false}));wideHit.children[1].position.z=.095;R.add(wideHit);
const LOGO3=tileLogo(2.3);R.add(LOGO3);
// ===== the places. Each gives [x,y,z, lean, turn, roll, size] for card i
const PL=[
 (i,t)=>{const p=BIG.at[i];return[p[0],p[1]+BIG.k*.5,0,0,.10*Math.sin(t*1.4+p[0]*.5),0,BIG.k*.93]},
 i=>{const p=BIG.at[i],s=BIG.k*.93;return[p[0]*1.12+(hash(i,1)-.5)*1.2,s*.09+Math.floor(hash(i,2)*4)*s*.13,1.4+hash(i,3)*3.2-1.2,-1.5708+(hash(i,5)-.5)*.16,(hash(i,6)-.5)*.1,(hash(i,7)-.5)*2.4,s]},
 (i,t)=>{const c=i%20,r=Math.floor(i/20);return[(c-9.5)*.95,r*.95+.55,-3.2+.14*Math.sin(t*2+c*.6+r*.4),0,0,0,.80]},
 (i,t)=>{const c=i%20,r=Math.floor(i/20);return[(c-9.5)*.95,r*.95+.55,-3.6,0,0,0,.80]},
 (i,t)=>{const a=i/N*6.2832*4+t*1.15,ring=i%4,rr_=4.6+ring*.5;const b=(i-ring)/N*6.2832+t*(ring%2?.55:-.55)+ring*.4;return[Math.sin(b)*rr_*1.25,2.25+(ring-1.5)*.52-1.35*Math.cos(b)+.12*Math.sin(a*2+ring),Math.cos(b)*rr_-1.2,0,b,0,.62]},
 (i,t)=>{const p=ONE.at[i];return[p[0],p[1]+ONE.k*.5,0,0,.16*Math.sin(t*1.5+p[1]*.7),0,ONE.k*.93]}];
const MOV=[[S[1],.55,'fall'],[S[2],.75],[S[3],.7],[S[4],.8],[S[5],.85]];
const where=(i,t)=>{let p=PL[0](i,t);const u0=EX(nm(t,.05+hash(i,20)*.7,.75+hash(i,20)*.7));p=[lerp((hash(i,21)-.5)*26,p[0],u0),lerp(9+hash(i,22)*6,p[1],u0),lerp(7,p[2],u0),lerp(hash(i,23)*7,p[3],u0),lerp(hash(i,24)*7,p[4],u0),lerp(2,p[5],u0),p[6]];MOV.forEach(([a,d,k],j)=>{const st_=k?(1-BIG.at[i][1]/3.8)*.22:hash(i,30+j)*.28,u=nm(t,a+st_,a+st_+d);if(u<=0)return;const q=PL[j+1](i,t),v=k?u*u:IO(u);const arc=k?0:Math.sin(Math.PI*u)*(.6+hash(i,40+j)*.8);p=p.map((s,m)=>lerp(s,q[m],j===3?IO(m===2?nm(u,.45,1):nm(u,0,.55)):v));if(j!==3){p[1]+=arc*.5;p[2]+=arc} // into the ring: first down, then forward, so nothing crosses the chosen card
  if(!k)p[4]+=Math.sin(Math.PI*u)*.6});return p};
const TY0=at(4,3)-.25,TY1=at(4,3)+.35,PK=at(4,-1)-.15;
const set=t=>{const pk=IO(nm(t,PK,PK+.5)),back=IO(nm(t,S[5],S[5]+.6)),big=pk*(1-back);cards.forEach((g,i)=>{const p=where(i,t);if(i===HIT){const z=t<S[5]+.6?big:0;p[0]=lerp(p[0],0,z);p[1]=lerp(p[1],2.55,z);p[2]=lerp(p[2],1.4,z);p[4]=lerp(p[4],z>0?6.2832:0,z);p[6]*=lerp(1,1.6,z)}else if(t>TY0&&t<S[4]+.3){const m=nm(t,TY0+hash(i,50)*.5,TY0+.3+hash(i,50)*.5)*(1-nm(t,S[4],S[4]+.3));p[2]-=m*1.6;p[6]*=1-.28*m}pose(g,...p)});
 const w=BO(nm(t,PK+.36,PK+.75))*(1-nm(t,S[5]-.05,S[5]+.18));cards[HIT].visible=cards[HIT].visible&&w<.2;pose(wideHit,0,2.55+.05*Math.sin(t*2),1.6,-.03,.10*Math.sin(t*1.3),0,w);
 const l=BO(nm(t,at(3,2)-.12,at(3,2)+.4))*(1-IO(nm(t,S[3]-.1,S[3]+.3)));pose(LOGO3,0,2.35,.4,0,.18*Math.sin(t*1.6)+(1-l)*2,0,l)};
const cam=t=>{const c=kf(t,[[0,[-1.6,2.6,12.6]],[S[1],[-.5,2.5,11.6],LIN],[S[1]+.5,[-.2,3.6,12.2]],[S[2],[0,3.6,12.2]],[S[2]+.8,[0,2.7,11.0]],[S[4],[0,2.5,10.7],LIN],[S[4]+.9,[0,3.1,12.6]],[S[5],[.7,3.1,12.6],LIN],[S[5]+.8,[0,2.5,12.0]],[E0,[.6,2.5,11.4],LIN]]);look(R,c,[0,kf(t,[[0,2.1],[S[1],2.1],[S[1]+.5,1.5],[S[2],1.5],[S[2]+.7,2.45]]),0],34)};
const ground=t=>{const d=kf(t,[[0,0],[S[2]-.1,0],[S[2]+.4,1],[S[5]-.1,1],[S[5]+.4,0]]);bg(mix(PA,BR,d));glow(500,120,1200,'#ffffff',.8-.45*d);glow(1700,1000,900,mix(BR,'#ffffff',.3),.35)};
scn(0,E0+.3,(t,q)=>{ground(t);set(t);cam(t);const o=IN(nm(t,E0-.1,E0+.15)),T0=(l,y,f,c)=>said(t,l,X,y,fit(VOICE[l-1].text,f,1640,850),{w:850,c,max:1700,out:(S[l]??E0)-.2,d:.28});
 shoot(R,{o:1-o});if(q>=S[4]&&q<S[5])T0(5,180,150,'#ffffff');
 if(q<S[1])T0(1,965,96,INK);else if(q<S[2])T0(2,215,170,INK);else if(q<S[3])T0(3,195,150,'#ffffff');else if(q<S[4]){const u=EX(nm(t,S[3],S[3]+.45)),w=1040,s=typed(P.find,t,TY0,TY1);put(X,lerp(-140,150,u),1,()=>{box(-w/2,-66,w,132,66,'#ffffff',{sh:60,shc:al(INK,.35)});icon('search',-w/2+82,0,58,BR,2.6);tx(s,-w/2+142,22,66,{w:750,c:INK,say:0});if(TQ(t)%.7<.45||t<TY1)rc(-w/2+148+wid(s,66,750),-36,5,72,BR)});T0(4,1005,110,'#ffffff')}else if(q>=S[5])T0(6,195,130,INK)});
for(let i=0;i<8;i++)cue(.35+i*.13,'pop',{i,db:-5,pan:(i%3-1)*.5});cue(S[1]+.45,'slam',{db:-3});for(let i=0;i<5;i++)cue(S[1]+.5+i*.07,'tick',{i,db:-2});cue(S[2]+.3,'whoosh');cue(at(3,2)+.05,'drop');cue(at(3,2)+.2,'ding');keys(P.find,TY0,TY1);cue(PK+.2,'swipe');cue(PK+.5,'ding',{i:4});cue(S[4]+.4,'whoosh',{i:1});cue(S[5]+.5,'whoosh',{i:2,db:-3});cue(at(6,-1)+.05,'drop',{db:-2});
// ===== End card
const END=E0+3.9;endCard(E0,END,{bg:t=>{bg(BR);glow(500,120,1200,'#ffffff',.35)},c:'#ffffff'});
film(END,{music:score(116,S[2],E0,E0)});
