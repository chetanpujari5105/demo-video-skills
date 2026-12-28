// Code-wall film: black screen, one typing font. A note to self multiplies into a wall, then becomes one line again.
// Line 1 is the first note, 2 the wall, 3 where it all ended up, 4 one empty line, 5 the name made of the wall, 6 type tag done, 7 what is not needed, 8 the end card.
lines(8);
const M={n:'Mono',w:500,ls:0},BR=K.brand,AC=K.accent,PA=K.paper,DM=mix(K.ink,PA,.42),cw=f=>wid('m',f,500,'Mono',0),m=(s,x,y,f,c=PA,o={})=>tx(s,x,y,f,{...M,c,...o}),caret=(t,x,y,f,c=BR,on_=0)=>{if(on_||TQ(t)%.7<.42)rc(x,y-f*.82,cw(f)*.9,f*1.06,c)};
const S=[0,at(2)-.12,at(3)-.12,at(4)-.14,at(5)-.12,at(6)-.14,at(7)-.12,at(8)-.1];
const base=t=>{bg(K.ink);glow(X,Y,1200,BR,.05)},lines_=t=>{C.save();C.globalAlpha=.05;for(let y=0;y<H;y+=6)rc(0,y+(t*20)%6,W,2,'#ffffff');C.restore()};
// ===== 1 · One note
const F1=74,first='note to self: '+P.wall[0],T0=at(1),T1=at(1,-1)-.05;
scn(0,S[1],t=>{base(t);const l=X-wid(first,F1,500,'Mono',0)/2,s=typed(first,t,T0-.1,at(1,3)+.35);const y=Y+20;m('>',l-90,y,F1,BR);m(s,l,y,F1);caret(t,l+wid(s,F1,500,'Mono',0)+6,y,F1,BR,t<at(1,3)+.35);const u=t>=T1?typed('again: '+P.wall[0],t,T1,T1+.35):'';if(u){m('>',l-90,y+120,F1,BR);m(u,l,y+120,F1,DM)}lines_(t)});
keys(first,T0-.1,at(1,3)+.35);keys('again: '+P.wall[0],T1,T1+.35);
// ===== 2 and 3 · The wall. Lines come faster and faster while the picture moves away
const COL=5,ROW=34,RH=62,CW=760,N=COL*ROW,born=i=>{const r=hash(i,3);return S[1]+.05+(end(2)-S[1]+.2)*Math.pow(r,.62)};
const cell=i=>{const c=i%COL,r=Math.floor(i/COL);return[(c-(COL-1)/2)*CW-CW/2+40,(r-(ROW-1)/2)*RH+16]},entry=i=>P.wall[Math.floor(hash(i,1)*P.wall.length)],spot=i=>P.places[Math.floor(hash(i,8)*P.places.length)];
const wall=(t,tint)=>{for(let i=0;i<N;i++){const b=born(i);if(t<b)continue;const[x,y]=cell(i),s=typed(entry(i),t,b,b+.25);tint(i,x,y,s)}};
const cam=t=>kf(t,[[S[1],2.1],[at(2,-1)+.3,.92,IO],[S[2]+.1,.92],[S[3],.72,SI]]);
scn(S[1],S[3]+.02,t=>{base(t);const o=IN(nm(t,S[3]-.18,S[3])),z=cam(t);put(X,Y,z,()=>{wall(t,(i,x,y,s)=>{const pl=hash(i,5)<.36,a=S[2]+.05+hash(i,6)*.8,on_=pl?go(t,a,.2):0;m('- '+s,x,y,36,mix(DM,PA,hash(i,2)*.7),{say:0});if(on_>0){const w=wid(spot(i),26,600,'Mono',0)+32,x1=x+wid('- '+entry(i),36,500,'Mono',0)+24;if(x1+w<x+CW+10)put(x1+w/2,y-12,BO(on_),()=>{const c=[BR,AC,'#ff7a90','#8fb8ff'][i%4];box(-w/2,-21,w,42,10,c);m(spot(i),-w/2+16,9,26,K.ink,{w:600,say:0})})}})},0,1-o);
 const l=q=>q<S[2]?2:3,q=TQ(t),v=VOICE[l(q)-1].text,f=fit(v,100,1500,700,'Mono',0),w=wid(v,f,700,'Mono',0)+110;const u=EX(nm(t,q<S[2]?S[1]:S[2],(q<S[2]?S[1]:S[2])+.35));put(X,Y,lerp(.9,1,u),()=>{box(-w/2,-f*1.05,w,f*2.1,18,q<S[2]?PA:BR,{sh:90,shc:'#000000'});said(t,l(q),0,f*.35,f,{n:'Mono',w:700,ls:0,c:K.ink,gap:.6,d:.12})},0,1-o);lines_(t)});
for(let i=0;i<16;i++)cue(S[1]+.1+(end(2)-S[1])*Math.pow(i/16,.7),'key',{i,db:-2});cue(S[1]+.03,'pop');cue(S[2]+.03,'slam',{db:-8});for(let i=0;i<6;i++)cue(S[2]+.2+i*.13,'pop',{i,db:-6});cue(S[3]-.05,'swipe');
// ===== 4 · One empty line
scn(S[3],S[4],t=>{base(t);const v=VOICE[3].text,f=fit(v,96,1500,600,'Mono',0);said(t,4,X,Y-60,f,{n:'Mono',w:600,ls:0,c:PA,gap:.6,d:.2});const u=go(t,S[3]+.1,.5);ln(X-640*u,Y+150,X+640*u,Y+150,DM,3);m('>',X-640,Y+120,F1,BR,{o:u});caret(t,X-560,Y+120,F1)});
cue(S[3]+.15,'bloom',{db:-4});
// ===== 5 · The name, cut out of the wall
scn(S[4],S[5],t=>{base(t);const o=IN(nm(t,S[5]-.18,S[5])),a=at(5,-1)-.1,u=EX(nm(t,a,a+.6)),f=fit(P.name,470,1700,900),i0=VOICE[4].words.slice(0,-1).map(w=>w[0]).join(' ');put(X,Y,1-.1*o,()=>{C.translate(-X,-Y);if(i0)m(i0,X,270,64,DM,{a:.5,o:go(t,S[4]+.05,.3)});if(t>a){C.save();C.beginPath();C.rect(0,0,lerp(0,W,u),H);C.clip();fillIn(()=>tx(P.name,X,Y+f*.30,f,{a:.5,w:900,say:0}),()=>{rc(0,0,W,H,mix(K.ink,BR,.30));for(let r=0;r<44;r++){let s='';for(let k=0;k<9;k++)s+=P.wall[Math.floor(hash(r,k)*P.wall.length)]+'  ';m(s,-((t*(60+80*hash(r,20)))%500)-60,r*26+12,24,hash(r,4)<.3?PA:BR,{say:0,w:700})}});C.restore();if(u<1)rc(W*u-6,Y-f*.5,12,f,BR);mark('sweep',W*u,Y)}},0,1-o);lines_(t)});
cue(at(5,-1),'slam',{db:-3});cue(at(5,-1)+.1,'whoosh',{db:-3});
// ===== 6 · Type it, tag it, done
const F6=88,ty=at(6,1)-.05,tg=at(6,3)-.05,dn=at(6,-1);
scn(S[5],S[6],t=>{base(t);const s=typed(P.once,t,ty,ty+.32),full=wid(P.once,F6,500,'Mono',0),tw=wid('#'+P.tag,54,600,'Mono',0)+60,bw=full+tw+250,l=X-bw/2,k=go(t,dn-.03,.25),u=go(t,S[5],.3);put(X,Y,lerp(.94,1,u)*(1+.02*pressAt(t,dn)),()=>{C.translate(-X,-Y);box(l,Y-110,bw,220,30,mix(K.ink,'#ffffff',.06),{line:mix(DM,BR,k),lw:3});box(l+54,Y-36,72,72,16,k>0?BR:'#00000000',{line:k>0?BR:DM,lw:4});if(k>0)put(l+90,Y,BO(k),()=>icon('check',0,0,56,K.ink,3.4));m(s,l+164,Y+30,F6,mix(PA,DM,k));const cx=l+170+wid(s,F6,500,'Mono',0);if(t<tg)caret(t,cx,Y+30,F6,BR,1);if(k>0)ln(l+164,Y+2,l+164+full*k,Y+2,BR,7);const g=BO(nm(t,tg,tg+.3));put(l+bw-44-tw/2,Y,g,()=>{box(-tw/2,-44,tw,88,18,AC);m('#'+P.tag,0,18,54,K.ink,{a:.5,w:600})})},0,u);said(t,6,X,260,96,{n:'Mono',w:600,ls:0,gap:.6,c:PA,hot:BR,d:.15});lines_(t)});
keys(P.once,ty,ty+.32);cue(tg+.05,'pop');cue(dn,'done');
// ===== 7 · Two lines deleted
scn(S[6],S[7],t=>{base(t);const f=130;P.none.slice(0,2).forEach((s,i)=>{const w0=at(7,i*2+1)-.06,w1=at(7,i*2+2)+.22,y=Y-40+i*210,l=430,u=go(t,w0,.2),k=EO(nm(t,w1,w1+.22));C.save();C.globalAlpha=u;rc(l-120,y-118,1240,166,mix(K.ink,'#ff4d6a',.10+.16*k));m('-',l-70,y,f,'#ff4d6a',{say:0});m(s,l+50,y,f,mix(PA,'#ff8fa0',k),{o:1-.45*k});if(k>0)ln(l+40,y-36,l+60+wid(s,f,500,'Mono',0)*k,y-36,'#ff4d6a',9);C.restore()});lines_(t)});
[0,1].forEach(i=>{cue(at(7,i*2+1),'key');cue(at(7,i*2+2)+.3,'swipe',{i,db:-1})});
// ===== 8 · End card
const E0=S[7],END=end(8)+1.8;endCard(E0,END,{bg:t=>{base(t);lines_(t)},c:PA,pill:BR,pillc:K.ink,tag:at(8,2)-E0,tf:66});
film(END,{music:score(100,at(5,-1),S[7],E0)});
