// Ink-line film: white paper, black words and one red thread. The thread holds the day up, disappears, snaps, ties itself into clutter and ends as a single line.
// Line 1 of script.txt: the thread arrives. 2: something hangs from it. 3: it fades. 4: it snaps on the last word. 5: three kinds of clutter, pulled away one by one. 6: one line. 7: the end card.
lines(7);
const TH=K.brand,INK=K.ink,S=[0,...[2,3,4,5,6,7].map(l=>at(l)-.14)],TAU=6.2832;
// the thread: a list of points, inked from a to b (0-1) with a slightly uneven edge, like a pen on paper
const thread=(p,o={})=>{const{a=0,b=1,w=9,c=TH}=o,n=p.length-1,i0=Math.floor(a*n),i1=Math.ceil(b*n);if(i1<=i0||(o.o??1)<=0)return;C.save();C.globalAlpha*=o.o??1;C.lineCap=C.lineJoin='round';C.strokeStyle=c;C.lineWidth=w;C.beginPath();for(let i=i0;i<=i1;i++)i===i0?C.moveTo(...p[i]):C.lineTo(...p[i]);C.stroke();C.fillStyle=c;for(let i=i0;i<i1;i+=2){const h=hash(i,w);if(h<.5){C.beginPath();C.arc(p[i][0]+(hash(i,2)-.5)*w*1.1,p[i][1]+(hash(i,4)-.5)*w*1.1,w*(.18+.35*h),0,TAU);C.fill()}}C.strokeStyle=al('#ffffff',.28);C.lineWidth=w*.18;C.beginPath();for(let i=i0;i<=i1;i++)i===i0?C.moveTo(p[i][0]-w*.18,p[i][1]-w*.2):C.lineTo(p[i][0]-w*.18,p[i][1]-w*.2);C.stroke();C.restore();mark('th'+p.length,...p[Math.round(n/2)]);mark('te'+p.length,...p[i1])};
const pts=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),morph=(a,b,u)=>a.map((p,i)=>[lerp(p[0],b[i][0],u),lerp(p[1],b[i][1],u)]),N=420;
// the same thread in its different places
const wave=t=>pts(N,u=>[lerp(-60,W+60,u),700+70*Math.sin(u*7+t*1.5)*Math.sin(u*3.14)+26*Math.sin(u*17-t*2.2)]);
const R=205,CY=690,swing=t=>.13*Math.sin((t-S[1])*2.3)*Math.min(1,(t-S[1])*1.2),hang=t=>{const s=swing(t),k=Math.cos(s),q=Math.sin(s),y0=-40;return pts(N,u=>{const p=u<.42?[0,lerp(0,CY-R-y0,u/.42)]:[R*Math.sin((u-.42)/.58*TAU),CY-y0-R*Math.cos((u-.42)/.58*TAU)];return[X+p[0]*k-p[1]*q,y0+p[0]*q+p[1]*k]})};
const flat=(t,y=700)=>pts(N,u=>[lerp(-60,W+60,u),y]);
const paper=t=>{bg(K.paper);glow(500,200,1200,'#ffffff',.9);C.save();C.globalAlpha=.035;for(let i=0;i<150;i++)dot(hash(i,1)*W,hash(i,2)*H,1+hash(i,3)*2,INK);C.restore()};
const say=(t,l,y,f,o={})=>said(t,l,X,y,fit(VOICE[l-1].text,f,1560,800),{w:800,max:1700,c:INK,d:.4,...o});
const splat=(t,a,x,y,n,v)=>{const u=t-a;if(u<0||u>1.4)return;for(let i=0;i<n;i++){const g=hash(i,31)*TAU,s=v*(.3+hash(i,32)),e=1-Math.exp(-u*5);dot(x+Math.cos(g)*s*e,y+Math.sin(g)*s*e*.8+500*u*u*hash(i,33),(4+hash(i,34)*15)*(1-nm(u,.7,1.4)),TH);if(i<4)mark('sp'+i,x+Math.cos(g)*s*e,y)}};
const ball=(t,x,y,r,a)=>put(x,y,1,()=>{dot(0,0,R-3,al(mix(TH,K.paper,.0),1));tx(P.hangs,0,44,fit(P.hangs,150,R*1.6,850),{a:.5,w:850,c:on(TH)==='#ffffff'?'#ffffff':INK,say:0})},r,a);
// ===== 1 to 4 · One thread, four lines
const SN=at(4,-1)+.04;
scn(0,S[4],t=>{paper(t);const m=IO(nm(t,S[1]-.2,S[1]+.55)),dim=lerp(1,.07,SI(nm(t,at(3,2),at(3,-1)+.2)))+.0,back=go(t,S[3]-.05,.3),o=Math.max(dim,back);
 if(t<SN){const tight=nm(t,at(4,3),SN),p=morph(wave(t),hang(t),m);if(tight>0)p.forEach((q,i)=>{if(i<N*.42)q[0]+=Math.sin(i*.9+t*140)*5*tight*Math.sin(i/(N*.42)*3.14)});const sw=swing(t);if(m>.6){const L=CY+40;C.save();C.globalAlpha*=nm(m,.6,1);ball(t,X-Math.sin(sw)*L,-40+Math.cos(sw)*L,sw,1);C.restore()}thread(p,{b:m>0?1:EO(nm(t,.05,.9)),w:lerp(10,6.5,tight),o});
 }else{const e=t-SN,s0=swing(SN),fall=1500*e*e,p=pts(120,u=>[X-Math.sin(s0)*u*430+Math.sin(u*9+e*24)*90*u*Math.exp(-e*3),lerp(-60,lerp(430,60,EO(nm(e,0,.35))),u)]);thread(p,{w:8});ball(t,X-Math.sin(s0)*(CY+40),CY+fall,s0+e*1.6,1);const q=pts(60,u=>[X-Math.sin(s0)*500+Math.sin(u*7+e*20)*40*u,CY-R+fall-u*150]);thread(q,{w:8});splat(t,SN,X-Math.sin(s0)*440,400,46,520)}
 const f=l=>({out:S[l]-.16});if(t<S[1])say(t,1,330,170,f(1));else if(t<S[2])said(t,2,150,430,118,{a:0,w:800,max:600,c:INK,d:.4,...f(2)});else if(t<S[3])said(t,3,150,430,118,{a:0,w:800,max:600,c:INK,d:.4,...f(3)});else said(t,4,150,430,118,{a:0,w:800,max:600,c:INK,hot:TH,d:.4,...f(4)})});
cue(.3,'bloom');cue(S[1]+.2,'swipe');cue(S[1]+.5,'drop',{db:-4});cue(at(3,2)+.4,'bloom',{db:-8});cue(SN,'slam',{db:-2});cue(SN+.05,'whoosh',{db:-3});
// ===== 5 · Clutter, all tied from the same thread. Each is pulled out on its own words
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],poly=v=>{const L=[0];for(let i=1;i<v.length;i++)L.push(L[i-1]+Math.hypot(v[i][0]-v[i-1][0],v[i][1]-v[i-1][1]));return pts(320,u=>{const d=u*L.at(-1);let i=1;while(i<v.length-1&&L[i]<d)i++;const k=(d-L[i-1])/((L[i]-L[i-1])||1),j=2.2;return[lerp(v[i-1][0],v[i][0],k)+Math.sin(u*90)*j,lerp(v[i-1][1],v[i][1],k)+Math.cos(u*77)*j]})};
const ck=(x,y)=>[[x,y+24],[x+26,y+48],[x+72,y-12]],dash=(x,y,w)=>[[x,y],[x+w,y]];
const CL=[[[[60,H+60],[110,800],...rect(110,470,460,330).slice(3),...rect(110,470,460,330)],[[110,545],[570,545]],[[130,545],[150,495],[260,495],[280,545]],[[300,545],[320,495],[430,495],[450,545]],dash(160,620,300),dash(160,680,340),dash(160,740,220)],
 [[[X,H+60],[860,770],[830,520],[1050,500],[1075,745],[860,770]],[[900,500],[925,440],[1140,470],[1112,690],[1075,686]],dash(880,590,130),dash(886,640,140),dash(892,690,100)],
 [[[1860,H+60],[1780,810],...rect(1400,450,380,360).slice(2),[1780,450],[1780,810]],ck(1440,520),dash(1550,545,180),ck(1440,620),dash(1550,645,150),ck(1440,720),dash(1550,745,190)]].map(g=>g.map(poly));
const wd=(l,s)=>{const i=VOICE[l-1].words.findIndex((w,k)=>k>=s&&/[.!?]$/.test(w[0]));return i<0?-1:i},E1=wd(5,0),E2=wd(5,E1+1),E3=wd(5,E2+1);if(E3<0)throw Error('line 5 of script.txt needs three short sentences, one for each drawing');
const OUT=[E1,E2,E3].map(i=>at(5,i+1)+.12);
scn(S[4],S[5],t=>{paper(t);CL.forEach((p,i)=>{const b=IO(nm(t,S[4]-.05+i*.12,S[4]+.75+i*.12)),a=IN(nm(t,OUT[i],OUT[i]+.5));p.forEach((q,k)=>{const n=p.length,v=k?nm(b,.45+.5*(k-1)/n,.6+.5*(k-1)/n):nm(b,0,.6),z=k?nm(a,(n-k-1)/n*.5,(n-k)/n*.5):nm(a,.4,1);if(v*(1-z)>0)thread(q,{b:v*(1-z),w:8})})});
 const parts=[[1,E1+1],[E1+2,E2+1],[E2+2,E3+1]];parts.forEach(([a,b],i)=>{const nx=i<2?at(5,parts[i+1][0])-.26:S[5]-.2;const s=VOICE[4].words.slice(a-1,b).map(q=>q[0]).join(' ');said(t,5,X,260,fit(s,150,1560,800),{from:a,to:b,w:800,c:INK,out:nx,d:.35})})});
cue(S[4]+.2,'swipe');cue(S[4]+.5,'swipe',{i:2,db:-3});OUT.forEach((a,i)=>cue(a+.35,'whoosh',{i,db:-1}));
// ===== 6 · One line is left
scn(S[5],S[6],t=>{paper(t);const p=flat(t),u=EX(nm(t,S[5]-.05,S[5]+.6)),v=Math.exp(-(t-S[5])*3.2);p.forEach((q,i)=>{q[1]+=Math.sin(i*.16+t*30)*46*v*Math.sin(i/N*3.14)});thread(p,{b:u,w:11});say(t,6,480,190,{out:S[6]-.16})});
cue(S[5]+.05,'swipe',{db:1});cue(S[5]+.3,'bloom');
// ===== 7 · End card: the line comes up and underlines the name
const E0=S[6],END=end(7)+1.8;endCard(E0,END,{bg:paper,c:INK,pill:TH,pillc:on(TH)==='#ffffff'?'#ffffff':INK,tag:at(7,2)-E0});
const U=pts(N,u=>[lerp(X-NW()/2,X+NW()/2,u),556+7*Math.sin(u*5.5+.6)]);function NW(){return nameRow(200,200).w}
scn(E0,END,t=>{const z=1+.03*SI(nm(t,E0,END));put(X,Y,z,()=>{C.translate(-X,-Y);const u=IO(nm(t,E0-.05,E0+.5));thread(morph(flat(t),U,u),{w:lerp(11,9,u)})})});
film(END,{music:score(92,S[5],E0,E0,{soft:1})});
