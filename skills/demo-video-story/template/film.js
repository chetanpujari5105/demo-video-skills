// Story film: a voice tells it, and every time comes from words.js. at(line,word) = when that word is spoken.
// Change script.txt, run voice.py, and the film re-times itself. Add or remove a line and you add or remove its scene here.
const P=PRODUCT,at=(l,w=1)=>{const v=VOICE[l-1];if(!v||!v.words[w-1])throw Error(`script.txt has no line ${l} word ${w}`);return v.words[w-1][1]},end=l=>VOICE[l-1].end,next=l=>VOICE[l]?VOICE[l].t:end(l)+2,N=l=>VOICE[l-1].words.length;
const NW=P.name.split(' ').length;     // words in the product's name: it is the end of line 4 and the start of line 8
const MID=(l)=>(end(l)+next(l))/2; // the breath between line l and the next: the place to change scene
// The spoken words of one line, wrapped to rows, each appearing as it is said. o: from, to (word numbers), c (colour of most words), hot (last word's colour)
const say=(par,l,size,y,o={})=>{const ws=VOICE[l-1].words.slice((o.from||1)-1,o.to||99),max=o.max||W*.84,g=document.createElement('canvas').getContext('2d');g.font=`750 ${size}px Figtree`;const rows=[[]];let w=0;ws.forEach((q,i)=>{const n=g.measureText(q[0]).width*.95+size*.25;if(w+n>max&&rows[rows.length-1].length){rows.push([]);w=0}rows[rows.length-1].push(i);w+=n});
 const wrap=mk('<div class="abs" style="inset:0"></div>',par);rows.forEach((r,k)=>{const L=line(wrap,r.map(i=>[ws[i][0],i===ws.length-1?o.hot||'':o.c||'']),size,y+(k-(rows.length-1)/2)*size*1.14,o.x||X,max);r.forEach((i,j)=>show(L,j,ws[i][1],null,true))});return{wrap}};
const DARK={c:'lt',hot:'gw'},LIGHT={hot:'g1'},BIG=V?104:118,CAP=V?74:66;

// ===== 1 · The problem, in the dark
{const s=sc(0,MID(1)+.12),L=say(s,1,BIG,Y,DARK);cue(at(1),'bloom',{db:-6});tl.fromTo(L.wrap,{scale:1.05},{scale:.99,duration:MID(1)-.13,ease:'none'},0);hide(L,MID(1)-.12,.8,.24);tl.fromTo(G,{gl:.2},{gl:1,duration:1.4,ease:'power2.out'},0)}
// ===== 2 · Everything everywhere: a window lands on each beat of the sentence
{const a=MID(1),b=MID(2),s=sc(a,b+.1),L=say(s,2,V?88:96,Y,{...DARK,max:V?W*.78:W*.52}),pos=V?[[300,330,-7],[790,470,6],[270,1330,5],[800,1480,-6],[330,640,4],[770,1210,-3]]:[[330,250,-7],[1580,230,6],[300,820,5],[1610,840,-6],[960,140,3],[940,945,-3]],n=Math.min(P.mess.length,6);
 P.mess.slice(0,n).forEach((m,i)=>{const [x,y,r]=pos[i],t=lerp(at(2),Math.min(at(2,N(2)),b-1.15),i/Math.max(1,n-1)),e0=mk(`<div class="item" style="left:${x-190}px;top:${y-52}px;width:380px;height:104px;color:var(--ink);box-shadow:0 26px 70px rgba(0,0,0,.5)"><span class="bx">${ic(m[0])}</span><span>${esc(m[1])}<small>${esc(m[2])}</small></span></div>`,s),e=hi(e0,2);
  tl.fromTo(e,{opacity:0,scale:.5,rotation:r*4,y:70},{opacity:1,scale:V?1.02:1.12,rotation:r,y:0,duration:.46,ease:'back.out(1.6)'},t);cue(t+.1,i%2?'tick':'pop',{i,pan:x<X?-.35:.35,db:-3});
  tl.to(e,{rotation:r*1.5,y:-10,duration:Math.max(.05,b-.27-t-.47),ease:'none'},t+.47);tl.to(e,{x:(X-x)*.9,y:(Y-y)*.9,scale:.1,opacity:0,duration:.32,ease:'power2.in'},b-.26)});
 tl.to(G,{sh:.25,duration:b-a,ease:'sine.inOut'},a);hide(L,b-.2,.5,.26)}
// ===== 3 · The question: warm light takes over, and leaves a bright room
{const a=MID(2),b=MID(3),s=sc(a,b+.1);tl.to(G,{red:1,duration:.5,ease:'power2.inOut'},a-.05);cue(a+.25,'bloom');const L=say(s,3,BIG,Y,{c:'lt',hot:'lt'});tl.fromTo(L.wrap,{scale:1},{scale:1.05,duration:b-a-.25,ease:'none'},a);hide(L,b-.18,1.5,.26);
 tl.set(G,{li:1},b-.02);tl.to(G,{red:0,duration:.6,ease:'power2.inOut'},b);cue(b,'rise')}
// ===== 4 · Meet the product
{const a=MID(3),b=MID(4),s=sc(a,b+.12),z=mk('<div class="abs" style="inset:0"></div>',s),ls=V?300:230,t=at(4,N(4)-NW+1),A=say(z,4,V?84:78,V?Y-330:Y-260,{to:N(4)-NW});
 const nm_=mk(`<div class="abs say" style="white-space:pre;font-weight:850;letter-spacing:-.055em;line-height:1.1;font-size:${V?200:210}px;padding:0 .08em .1em 0">${esc(P.name)}</div>`,z);const room=V?W*.86:W*.82-ls-40;if(nm_.offsetWidth>room)nm_.style.fontSize=(V?200:210)*room/nm_.offsetWidth+'px';
 const w=nm_.offsetWidth,h=nm_.offsetHeight,lx=V?X:X-(ls+40+w)/2+ls/2,ly=V?Y-60:Y+20;nm_.style.left=(V?X-w/2:lx+ls/2+40)+'px';nm_.style.top=(V?Y+130:ly-h/2)+'px';
 const lg=mk(`<div class="abs" style="left:${lx-ls/2}px;top:${ly-ls/2}px;width:${ls}px;height:${ls}px">${logo('width:100%;height:100%')}</div>`,z);
 tl.fromTo(lg,{scale:0,rotation:-40},{scale:1,rotation:0,duration:.5,ease:'back.out(1.7)'},t-.12);cue(t+.02,'drop');tl.fromTo(nm_,{clipPath:'inset(-10% 100% -10% 0%)',x:-W*.04},{clipPath:'inset(-10% -5% -10% 0%)',x:0,duration:.5,ease:'power3.out'},t+.06);cue(t+.3,'swipe',{db:-5});
 tl.fromTo(z,{scale:1},{scale:1.04,duration:b-.12-a,ease:'none'},a);tl.to(z,{scale:.7,opacity:0,filter:'blur(14px)',duration:.24,ease:'power2.in'},b-.11)}
// ===== 5 · How it works: typed once, lands in place, while the voice says it
const cap=(s,l)=>{const L=say(s,l,CAP,V?300:92,{...LIGHT,max:V?W*.84:W*.9});return L};
{const a=MID(4),b=MID(5),s=sc(a+.08,b+.12),L=cap(s,5),ww=V?860:1180,wh=V?780:760,z=V?1.14:1.08,p=mk('<div class="p3" style="perspective:2200px"></div>',s),box=mk(`<div class="abs d3" style="left:${X-ww/2}px;top:${Y-wh/2+(V?90:76)}px;width:${ww}px;height:${wh}px">${appWindow(ww,wh)}</div>`,p),add=$('.add',box),rows=$('.rows',box),items=$$('.item',rows),w=rows.offsetWidth;
 const T=mk(`<div class="item" style="left:0;top:0;width:${w}px;z-index:4;box-shadow:0 0 0 3px var(--brand),0 26px 60px color-mix(in oklab,var(--brand),transparent 70%)"><span class="bx">${ic(P.screen.added[0])}</span><span><span class="ty" style="display:inline-block;min-height:1.2em"></span><small>${esc(P.screen.added[2])}</small></span></div>`,rows);hi($('.win',box),2);
 tl.set(box,{scale:z},0);tl.fromTo(box,{rotationX:46,rotationY:-18,z:-1300,y:H*.5,opacity:0},{rotationX:0,rotationY:0,z:0,y:0,opacity:1,duration:.7,ease:'power3.out'},a+.08);cue(a+.36,'whoosh');
 const t0=at(5)+.12,t1=Math.max(t0+.7,at(5,Math.min(N(5),4))),done=at(5,N(5)-1);
 tl.fromTo(T,{opacity:0,scale:.86},{opacity:1,scale:1,duration:.3,ease:'back.out(1.7)'},t0-.1);tl.to(items,{y:104,duration:.4,ease:'power3.inOut'},t0-.1);tl.to(items[items.length-1],{autoAlpha:0,duration:.2},t0-.1);type($('.ty',T),P.screen.added[1],t0+.15,t1);
 const c=cursor(),[ax,ay]=spot(add,done-.1);tl.set(c,{x:W*.88,y:H*.98,opacity:1},t0+.3);go(c,Math.max(t0+.35,done-.95),ax,ay,.75);press(c,done);tl.to(add,{scale:.92,duration:.07},done-.07).to(add,{scale:1,duration:.3,ease:'back.out(3)'},done);
 const ch=mk(`<div class="chip" style="margin-left:auto">${ic('check')}Done</div>`,T);tl.fromTo(ch,{scale:0},{scale:1,duration:.34,ease:'back.out(2.4)'},done+.14);cue(done+.24,'ding');tl.to(c,{opacity:0,duration:.2},b-.2);
 hide(L,b-.12,.9,.22);tl.to(box,{x:-W*.7,rotationY:34,opacity:0,duration:.34,ease:'power2.in'},b-.22);cue(b,'swipe')}
// ===== 6, 7 · One card per claim
[6,7].forEach((l,i)=>{const f=P.features[i],a=MID(l-1),b=MID(l),s=sc(a-.02,b+.12),L=say(s,l,V?92:100,V?Y+300:Y,V?LIGHT:{...LIGHT,x:i?X-330:X+360,max:W*.44}),p=mk('<div class="p3" style="perspective:1500px"></div>',s),x=V?X:i?X+480:X-470,y=V?Y-190:Y,e0=mk(featureCard(f,i),p);e0.style.left=x-240+'px';e0.style.top=y-150+'px';const e=hi(e0,2.6),d=i?1:-1;
 tl.fromTo(e,{x:d*W*.6,rotationY:d*-120,scale:.7,opacity:0},{x:0,rotationY:d*-12,scale:V?1.6:1.5,opacity:1,duration:.6,ease:'power3.out'},a);cue(a+.2,'whoosh',{i,pan:d*.35});tl.to(e,{rotationY:d*6,duration:Math.max(.05,b-.16-a-.61),ease:'sine.inOut'},a+.61);cue(at(l,N(l)),'ding',{i:i*4,db:-5});
 tl.to(e,{x:-d*W*.6,rotationY:d*90,opacity:0,duration:.3,ease:'power2.in'},b-.15);hide(L,b-.12,.8,.22)});
// ===== 8 · Back to the dark for the end card. The name lands on its word, then the tagline as it is spoken
const DUR=+(end(8)+1.9).toFixed(1);
{const a=MID(7),s=sc(a,0),z=mk('<div class="abs" style="inset:0"></div>',s),ls=V?260:200,t=at(8);tl.to(G,{red:1,duration:.3,ease:'power2.in'},a-.3);tl.set(G,{li:0,gl:1.15,sh:0},a);tl.to(G,{red:0,duration:.55,ease:'power2.out'},a+.01);cue(a,'bloom');
 const nm_=mk(`<div class="abs say" style="white-space:pre;color:#fff;font-weight:850;letter-spacing:-.055em;line-height:1.1;font-size:${V?180:190}px;padding:0 .08em .1em 0">${esc(P.name)}</div>`,z);const room=V?W*.86:W*.82-ls-40;if(nm_.offsetWidth>room)nm_.style.fontSize=(V?180:190)*room/nm_.offsetWidth+'px';
 const w=nm_.offsetWidth,h=nm_.offsetHeight,lx=V?X:X-(ls+40+w)/2+ls/2,ly=V?Y-370:Y-180;nm_.style.left=(V?X-w/2:lx+ls/2+40)+'px';nm_.style.top=(V?Y-200:ly-h/2)+'px';const lg=mk(`<div class="abs" style="left:${lx-ls/2}px;top:${ly-ls/2}px;width:${ls}px;height:${ls}px;filter:drop-shadow(0 0 60px color-mix(in oklab,var(--brand),transparent 30%))">${logo('width:100%;height:100%',P.logoOnDark||P.logo)}</div>`,z);
 tl.fromTo(lg,{scale:0},{scale:1,duration:.46,ease:'back.out(1.7)'},t-.1);cue(t+.02,'slam',{db:-5});tl.fromTo(nm_,{clipPath:'inset(-10% 100% -10% 0%)',x:-W*.04},{clipPath:'inset(-10% -5% -10% 0%)',x:0,duration:.46,ease:'power3.out'},t);
 say(z,8,V?84:82,V?Y+60:Y+30,{...DARK,from:NW+1});
 const u=mk(`<div class="abs say" style="top:${V?Y+190:Y+140}px;height:116px;border-radius:60px;padding:0 58px;background:var(--accent);color:var(--on-accent);display:grid;place-items:center;font-weight:800;font-size:56px;letter-spacing:-.035em;white-space:nowrap">${esc(P.url)}</div>`,z);u.style.left=X-u.offsetWidth/2+'px';tl.fromTo(u,{scale:0},{scale:1,duration:.46,ease:'back.out(1.8)'},end(8)-.1);cue(end(8)+.05,'pop');
 if(P.note){const n=mk(`<div class="abs say" style="white-space:nowrap;top:${V?Y+350:Y+300}px;font-weight:600;font-size:${V?36:32}px;color:#ffffffb8">${esc(P.note)}</div>`,z);n.style.left=X-n.offsetWidth/2+'px';rise(n,end(8)+.35,{y:24,s:1,d:.4})}cue(end(8)+.6,'sparkle')}

// the built-in beat is slowed or sped up a little so one chord lands on the end card
{const B=60/118,h=at(8),o=h%B;film(DUR,{music:{bpm:118,offset:o,drop:o+B*Math.round((MID(3)-o)/B),stop:o+B*Math.round((MID(7)-o)/B),hit:h}})}
