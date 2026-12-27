// Launch film: music-led, no voice. Every time is written in beats, so changing BPM re-times the whole film.
// b(8) is the moment of beat 8, len(2) is how long two beats last.
const BPM=120,START=0,b=n=>START+n*60/BPM,len=n=>n*60/BPM,P=PRODUCT,BIG=V?150:170,MED=V?112:118;

// ===== 1 · Hook (beats 0-5): the problem in words, then the answer lands big
{const s=sc(0,b(5.1)),A=line(s,words(P.hook[0]),MED,Y),n=A.b.length;
 A.b.forEach((_,i)=>show(A,i,.2+i*len(2)/n));tl.fromTo(A.wrap,{scale:1.04},{scale:.98,duration:b(2.5)-.2,ease:'none'},.2);hide(A,b(2.5),.3,.22);
 const B=line(s,words(P.hook[1],'g1'),BIG,Y);tl.set(B.el,{x:B.xs[B.xs.length-1]},0);
 tl.fromTo(B.wrap,{scale:2.3,opacity:0,filter:'blur(26px)'},{scale:1.03,opacity:1,filter:'blur(0px)',duration:.34,ease:'power3.out'},b(3)-.12);cue(b(3),'slam',{db:-5});
 tl.to(B.wrap,{scale:.96,duration:b(4.55)-b(3)-.24,ease:'none'},b(3)+.23);hide(B,b(4.6),.3,.2)}

// ===== 2 · The product (beats 4.6-14): window flies in, one click, the result appears
{const s=sc(b(4.5),b(14)),ww=V?860:1180,wh=V?780:760,z=V?1.12:1.12,p=mk(`<div class="p3" style="perspective:2200px"></div>`,s),box=mk(`<div class="abs d3" style="left:${X-ww/2}px;top:${Y-wh/2+(V?70:60)}px;width:${ww}px;height:${wh}px">${appWindow(ww,wh)}</div>`,p);
 const add=$('.add',box),rows=$('.rows',box),items=$$('.item',rows),win=hi($('.win',box),2);
 tl.fromTo(box,{rotationX:58,rotationY:-24,z:-1900,y:H*.5,opacity:0},{rotationX:10,rotationY:-13,z:-60,y:0,opacity:1,duration:.75,ease:'power3.out'},b(4.7));cue(b(5.2),'whoosh');
 tl.fromTo(items,{x:140,opacity:0},{x:0,opacity:1,duration:.42,stagger:.07,ease:'power3.out'},b(5.4));items.forEach((_,i)=>cue(b(5.4)+.12+i*.07,'tick',{i,db:-4}));
 tl.to(box,{rotationX:0,rotationY:0,z:0,scale:z,duration:len(1.6),ease:'power2.inOut'},b(6.8));
 const T=line(s,words(P.action,'g1'),V?100:84,V?270:92);T.b.forEach((_,i)=>show(T,i,b(7)+i*len(.5),'word',true));
 const c=cursor(),at=b(10),[ax,ay]=spot(add,at-.1);tl.set(c,{x:W*.9,y:H*1.05,opacity:1},b(8));go(c,b(8.1),ax,ay,len(1.7));press(c,at);
 tl.to(add,{scale:.92,duration:.07},at-.07).to(add,{scale:1,duration:.3,ease:'back.out(3)'},at);
 // the new row drops in at the top and pushes the others down
 const w=rows.offsetWidth,N=mk(row(P.screen.added,0,w,'box-shadow:0 0 0 3px var(--brand),0 20px 44px color-mix(in oklab,var(--brand),transparent 78%);z-index:2'),rows);tl.set(N,{opacity:0},0);
 tl.to(items,{y:104,duration:.4,ease:'power3.inOut'},at+.1);tl.to(items[items.length-1],{autoAlpha:0,duration:.2},at+.1+.0);
 tl.fromTo(N,{y:-60,scale:.86,opacity:0},{y:0,scale:1,opacity:1,duration:.42,ease:'back.out(1.7)',immediateRender:false},at+.16);cue(at+.3,'drop');
 const ch=mk(`<div class="chip" style="margin-left:auto">${ic('check')}Done</div>`,N);tl.fromTo(ch,{scale:0},{scale:1,duration:.34,ease:'back.out(2.4)'},b(11.2));cue(b(11.2)+.08,'ding');
 go(c,b(10.8),W*.72,H*.9,len(1.4));tl.to(c,{opacity:0,duration:.16},b(13));
 tl.to(box,{scale:z*1.045,duration:len(2),ease:'none'},b(11));hide(T,b(13.1),.8,.2);tl.to(box,{rotationY:38,z:-1500,x:-W*.55,opacity:0,duration:.42,ease:'power2.in'},b(13.1));cue(b(13.6),'swipe')}

// ===== 3 · Three reasons (beats 14-20.4): one word per two beats, its card swings in with it
{const s=sc(b(13.6),b(20.5)),p=mk('<div class="p3" style="perspective:1500px"></div>',s),at=V?[[330,430,-7],[750,690,6],[540,1290,-4]]:[[330,250,-8],[1590,300,8],[960,880,-4]];
 P.features.slice(0,3).forEach((f,i)=>{const t=b(14+i*2),[x,y,r]=at[i],e0=mk(featureCard(f,i),p);e0.style.left=x-240+'px';e0.style.top=y-150+'px';const e=hi(e0,1.8);
  tl.fromTo(e,{x:X-x,y:Y-y,z:-700,rotationY:i%2?-240:240,rotationZ:r*3,scale:.4,opacity:0},{x:0,y:0,z:0,rotationY:i%2?-9:9,rotationZ:r,scale:1,opacity:1,duration:.6,ease:'power3.out'},t);cue(t+.2,'whoosh',{i,pan:i%2?.35:-.35});
  tl.to(e,{y:-14,rotationZ:r*.6,duration:Math.max(.05,b(19.6)-t-.62),ease:'none'},t+.61);tl.to(e,{x:(X-x)*-1.4,y:(Y-y)*-1.4,z:500,opacity:0,duration:.3,ease:'power2.in'},b(19.7))});
 const L=line(s,P.features.slice(0,3).map((f,i)=>[f[1],['g2','g1','g1'][i]]),V?120:130,V?960:560,X,V?W*.94:W*.62);[0,1,2].forEach(i=>show(L,i,b(14.5+i*2)));hide(L,b(19.7),.6,.24)}

// ===== 4 · 0 to 100 (beats 20-24): the bar fills, snaps into a tick, confetti
const S=STATE.count={v:0,w:0,a:0,conf:0};
{const s=sc(b(20),b(24.2)),bw=V?860:1300,bh=V?104:112,top=Y+20,bar=mk(`<div class="abs" style="left:${X-bw/2}px;top:${top}px;width:${bw}px;height:${bh}px;border-radius:99px;background:color-mix(in oklab,var(--brand),#fff 82%);overflow:hidden"><div class="abs f" style="left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,var(--brand2),var(--brand) 60%,var(--accent))"></div></div>`,s),num=mk(`<div class="abs say" style="left:0;right:0;top:${top-(V?250:230)}px;text-align:center;font-weight:800;font-size:${V?210:200}px;letter-spacing:-.06em;line-height:1;font-variant-numeric:tabular-nums"></div>`,s);
 rise(bar,b(20)+.02,{d:.3});rise(num,b(20)+.06,{d:.3});tl.to(S,{v:100,duration:len(1.5),ease:'power2.inOut'},b(20.4));[20,45,70,90].forEach((v,i)=>cue(b(20.75+i*.26),'tick',{i:i*2}));
 FRAME.push(()=>{num.textContent=Math.round(S.v);$('.f',bar).style.width=Math.max(bh,bw*S.v/100)+'px'});
 tl.to(num,{opacity:0,y:-40,filter:'blur(12px)',duration:.16,ease:'power2.in'},b(21.75));tl.to(bar,{left:X-bh/2,width:bh,duration:.2,ease:'power3.in'},b(21.6));tl.set(bar,{autoAlpha:0},b(22));
 const d=mk(`<div class="abs" style="left:${X-130}px;top:${top+bh/2-130}px;width:260px;height:260px;border-radius:50%;background:linear-gradient(140deg,var(--mid),var(--brand) 55%,var(--brand2));display:grid;place-items:center;box-shadow:0 34px 80px color-mix(in oklab,var(--brand2),transparent 60%)"><svg width="160" height="160" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.500L19 7.500" pathLength="1" stroke-dasharray="1 1"/></svg></div>`,s);
 tl.set(d,{opacity:0},0);tl.set(d,{opacity:1},b(22)-.01);tl.fromTo(d,{scale:.42},{scale:1,duration:.36,ease:'back.out(1.9)'},b(22)-.01);tl.fromTo($('path',d),{strokeDashoffset:1,opacity:0},{strokeDashoffset:0,opacity:1,duration:.24,ease:'power2.out'},b(22)+.1);
 cue(b(22),'confetti');cue(b(22)+.14,'done');tl.set(S,{conf:1},b(22));const K=line(s,words(P.result,'g1'),V?130:140,top-(V?170:160));K.b.forEach((_,i)=>show(K,i,b(22)+.04+i*.09,null,true));
 hide(K,b(23.6),.7,.2);tl.to(d,{scale:0,opacity:0,duration:.22,ease:'power2.in'},b(23.6));tl.to(S,{conf:0,duration:.2},b(23.6))}
const cv=mk(`<canvas width="${W*2}" height="${H*2}" style="inset:0;width:${W}px;height:${H}px"></canvas>`),g=cv.getContext('2d'),CC=['brand','accent','ink','mid','accent','brand'].map(k=>getComputedStyle($('.sc')).getPropertyValue('--'+k)||P.colors.brand).map(c=>{const e=mk(`<i style="color:${c}"></i>`),v=getComputedStyle(e).color;e.remove();return v});
const CF=[...Array(110)].map((_,i)=>({x:X+(rnd()-.5)*W*1.1,y:-60-rnd()*H*.8,v:H*(.42+rnd()*.42),s:15+rnd()*20,c:CC[i%CC.length],p:rnd()*6.28,w:3+rnd()*5,d:rnd()*110-55}));
FRAME.push(t=>{g.clearRect(0,0,W*2,H*2);if(S.conf<=0)return;const u=t-b(22);for(const p of CF){const y=p.y+p.v*(u*1.1+.9*(1-Math.exp(-u*4))),x=p.x+p.d*u+24*Math.sin(u*p.w+p.p);if(y<-60||y>H+60)continue;g.save();g.globalAlpha=S.conf;g.translate(x*2,y*2);g.rotate(p.p+u*p.w*.6);const f=Math.cos(u*p.w+p.p);g.fillStyle=p.c;g.beginPath();g.roundRect(-p.s,-p.s*.6*Math.abs(f)-1,p.s*2,p.s*1.2*Math.abs(f)+2,5);g.fill();g.restore()}});

// ===== 5 · End card (beats 24-32): logo lands, name slides out of it, tagline, address
const DUR=b(32);
{const s=sc(b(23.8),0),z=mk('<div class="abs" style="inset:0"></div>',s),ls=V?260:210,NM=mk(`<div class="abs say" style="font-weight:850;font-size:${V?190:200}px;letter-spacing:-.055em;line-height:1.1;white-space:pre;padding:0 .08em .1em 0">${esc(P.name)}</div>`,z);
 let fs=V?190:200,room=V?W*.86:W*.8-ls-40;if(NM.offsetWidth>room){fs*=room/NM.offsetWidth;NM.style.fontSize=fs+'px'}
 const nw=NM.offsetWidth,nh=NM.offsetHeight,lx=V?X:X-(ls+40+nw)/2+ls/2,ly=V?Y-370:Y-170,nx=V?X-nw/2:lx+ls/2+40,ny=V?Y-190:ly-nh/2;Object.assign(NM.style,{left:nx+'px',top:ny+'px'});
 const lg=mk(`<div class="abs" style="left:${lx-ls/2}px;top:${ly-ls/2}px;width:${ls}px;height:${ls}px">${logo('width:100%;height:100%')}</div>`,z);
 tl.fromTo(lg,{y:-H*.75,rotation:-30},{y:0,rotation:0,duration:.34,ease:'power2.in'},b(24)-.34);cue(b(24),'slam');tl.to(lg,{scaleX:1.16,scaleY:.8,transformOrigin:'50% 100%',duration:.06},b(24)).to(lg,{scaleX:1,scaleY:1,duration:.5,ease:'elastic.out(1.1,.45)'},b(24)+.06);
 tl.fromTo(NM,{clipPath:'inset(-10% 100% -10% 0%)',x:-W*.04},{clipPath:'inset(-10% -5% -10% 0%)',x:0,duration:.5,ease:'power3.out'},b(24.4));cue(b(24.8),'swipe',{pan:.2});
 const T=line(z,words(P.tagline,'g1'),V?86:80,Y+(V?80:50));T.b.forEach((_,i)=>show(T,i,b(25.6)+i*.11,i?null:'word',true));
 const u=mk(`<div class="abs say" style="top:${Y+(V?210:158)}px;height:120px;border-radius:60px;padding:0 60px;background:var(--accent);color:var(--on-accent);display:grid;place-items:center;font-weight:800;font-size:58px;letter-spacing:-.035em;white-space:nowrap">${esc(P.url)}</div>`,z);u.style.left=X-u.offsetWidth/2+'px';
 tl.fromTo(u,{scale:0},{scale:1,duration:.46,ease:'back.out(1.8)'},b(27)-.05);cue(b(27)+.04,'pop');
 if(P.note){const n=mk(`<div class="abs say" style="white-space:nowrap;top:${Y+(V?380:325)}px;font-weight:620;font-size:${V?38:34}px;letter-spacing:-.01em;color:var(--mut)">${esc(P.note)}</div>`,z);n.style.left=X-n.offsetWidth/2+'px';rise(n,b(28),{y:26,s:1,d:.4})}
 cue(b(28.2),'sparkle');tl.fromTo(z,{scale:1},{scale:1.03,duration:DUR-b(26),ease:'sine.inOut'},b(26))}

film(DUR,{music:{bpm:BPM,offset:START,drop:b(5),stop:b(20),hit:b(24)}});
