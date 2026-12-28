// Drawing kit for the canvas styles. film.js uses these names; you should not need to edit this file.
// Everything is a pure function of t (seconds): draw(t) paints that moment from nothing. No Date, no Math.random, nothing remembered between frames.
const Q=new URLSearchParams(location.search),SCALE=+(Q.get('scale')||1),FPS=+(Q.get('fps')||60),W=1920,H=1080,X=960,Y=540,P=PRODUCT,K=P.colors,st=document.getElementById('stage');
document.body.style.cssText='margin:0;overflow:hidden';st.style.cssText=`position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000`;
const CUES=[],SC=[],PRE=[],IM={},tl=gsap.timeline({paused:true});Object.assign(window,{CUES,STATE:{},tl,TEXT:[]});
const newCanvas=()=>{const c=document.createElement('canvas');c.width=W*SCALE;c.height=H*SCALE;c.getContext('2d',{willReadFrequently:false}).scale(SCALE,SCALE);return c};
const CV=newCanvas();CV.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px`;st.append(CV);let C=CV.getContext('2d');

// ---- time and movement
const cl=(u,a=0,b=1)=>Math.min(b,Math.max(a,u)),nm=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,u)=>a+(b-a)*u,E=n=>gsap.parseEase(n);
const EO=E('power3.out'),EX=E('expo.out'),IO=E('power3.inOut'),XIO=E('expo.inOut'),BO=E('back.out(1.7)'),IN=E('power3.in'),SI=E('sine.inOut'),LIN=u=>u;
const TQ=t=>Math.round(t*FPS)/FPS+1e-6;                       // the frame a moment belongs to. Hard cuts and typed letters use it, so motion blur never shows two of them at once
const go=(t,a,d,e=EO)=>e(nm(t,a,a+d));                        // 0 to 1, starting at a and taking d seconds
const spring=(t,f=3,z=5)=>t<=0?0:1-Math.exp(-z*t)*Math.cos(2*Math.PI*f*t); // 0 to 1 with a wobble
const hash=(i,j=0)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};       // a fixed "random" number for item i
const kf=(t,k)=>{let i=1;while(i<k.length-1&&t>=k[i][0])i++;const u=(k[i][2]||IO)(nm(t,k[i-1][0],k[i][0]));return Array.isArray(k[i][1])?k[i][1].map((v,j)=>lerp(k[i-1][1][j],v,u)):lerp(k[i-1][1],k[i][1],u)}; // keyframes: [time, value or list, ease into it]
const cue=(t,k,o={})=>CUES.push({t:+t.toFixed(3),k,...o});   // a sound whose loudest point lands on t
const scn=(a,b,f)=>SC.push({a,b,f});                          // a scene: f(t, frame time) paints it from a to b. Later scenes paint on top
const film=(dur,o={})=>{window.FILM={dur,wide:true,...o}};    // call once at the end of film.js

// ---- colour
const hex=h=>{h=h.length===4?'#'+[...h.slice(1)].map(c=>c+c).join(''):h;const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const al=(h,a)=>`rgba(${hex(h)},${cl(a)})`,mix=(p,q,u)=>{const a=hex(p),b=hex(q);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],cl(u))).toString(16).padStart(2,'0')).join('')};
const isDark=h=>{const[r,g,b]=hex(h);return r*.299+g*.587+b*.114<150},on=h=>isDark(h)?'#ffffff':K.ink; // readable text colour on h

// ---- what moved: motion blur takes more exposures of fast things. put() and tx() report by themselves; call mark() for anything you move another way
let MK=new Map,CN={};const mark=(k,x,y,r=0)=>{const m=C.getTransform(),n=CN[k]=(CN[k]||0)+1;MK.set(k+n,[(m.a*x+m.c*y+m.e)/SCALE,(m.b*x+m.d*y+m.f)/SCALE,r*Math.hypot(m.a,m.b)/SCALE,Math.atan2(m.b,m.a)])};
window.speed=(t,h)=>{draw(Math.max(0,t-h));const a=MK;draw(t+h);let d=0;for(const[k,p]of a){const q=MK.get(k);if(!q)continue;const s=v=>v[0]>-v[2]&&v[0]<W+v[2]&&v[1]>-v[2]&&v[1]<H+v[2];if(s(p)||s(q))d=Math.max(d,Math.hypot(p[0]-q[0],p[1]-q[1])+Math.abs(p[2]-q[2])+Math.min(Math.abs(p[3]-q[3]),1)*Math.min(p[2],900))}return d};

// ---- shapes. x,y is the top left unless it says centre
const rc=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h)},bg=c=>rc(0,0,W,H,c);
const rr=(x,y,w,h,r)=>{C.beginPath();C.roundRect(x,y,Math.max(0,w),Math.max(0,h),Math.max(0,Math.min(r,w/2,h/2)))};
const box=(x,y,w,h,r,c,o={})=>{C.save();if(o.sh){C.shadowColor=o.shc||'rgba(10,12,40,.26)';C.shadowBlur=o.sh*SCALE;C.shadowOffsetY=(o.dy??o.sh*.4)*SCALE}rr(x,y,w,h,r);C.fillStyle=c;C.fill();C.restore();if(o.line){rr(x,y,w,h,r);C.strokeStyle=o.line;C.lineWidth=o.lw||2;C.stroke()}};
const ln=(x0,y0,x1,y1,c,w=2)=>{C.strokeStyle=c;C.lineWidth=w;C.beginPath();C.moveTo(x0,y0);C.lineTo(x1,y1);C.stroke()};
const circ=(x,y,r,c,w=2,a0=0,a1=6.2832)=>{if(r>0){C.strokeStyle=c;C.lineWidth=w;C.beginPath();C.arc(x,y,r,a0,a1);C.stroke()}},dot=(x,y,r,c)=>{if(r>0){C.fillStyle=c;C.beginPath();C.arc(x,y,r,0,6.2832);C.fill()}};
const put=(x,y,s,f,r=0,a=1)=>{if(a<=0||s<=0)return;C.save();C.translate(x,y);if(r)C.rotate(r);C.scale(s,s);C.globalAlpha*=cl(a);mark('g',0,0,260);f();C.restore()}; // draw f around the centre x,y at size s, turned by r, seen at strength a
const clip=(x,y,w,h,r,f)=>{C.save();rr(x,y,w,h,r);C.clip();f();C.restore()};
const blur=(px,f)=>{if(px<.3)return f();const L=layer(f);C.save();C.filter=`blur(${px*SCALE}px)`;C.setTransform(SCALE,0,0,SCALE,0,0);C.drawImage(L,0,0,W,H);C.restore();free(L)};
const POOL=[],free=c=>POOL.push(c),layer=f=>{const c=POOL.pop()||newCanvas(),g=c.getContext('2d'),old=C;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);g.setTransform(old.getTransform());C=g;f();C=old;return c}; // paint f on its own sheet. Draw the sheet with sheet(L), then free(L)
const sheet=(L,o={})=>{C.save();C.setTransform(SCALE,0,0,SCALE,0,0);C.globalAlpha=o.o??1;if(o.mode)C.globalCompositeOperation=o.mode;if(o.blur)C.filter=`blur(${o.blur*SCALE}px)`;C.drawImage(L,0,0,W,H);C.restore()};
const fillIn=(shape,paint)=>{const M=layer(shape),L=layer(()=>{C.setTransform(SCALE,0,0,SCALE,0,0);paint();C.globalAlpha=1;C.globalCompositeOperation='destination-in';C.setTransform(1,0,0,1,0,0);C.drawImage(M,0,0)});sheet(L);free(L);free(M)}; // paint, seen only inside shape: gradient letters, pictures in words
const glow=(x,y,r,c,a=1)=>{const g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,al(c,a));g.addColorStop(.35,al(c,a*.42));g.addColorStop(1,al(c,0));C.fillStyle=g;C.fillRect(x-r,y-r,2*r,2*r)};
const grad=(x0,y0,x1,y1,...c)=>{const g=C.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const pic=(im,x,y,w,h,r=0,px=.5,py=.5)=>{const iw=im.width,ih=im.height,k=Math.max(w/iw,h/ih);clip(x,y,w,h,r,()=>C.drawImage(im,x-(iw*k-w)*px,y-(ih*k-h)*py,iw*k,ih*k))}; // a picture cropped to fill a box

// ---- text. x is the left edge, the middle (a:.5) or the right edge (a:1). y is the baseline
// o: w weight, n font, c colour, a align, ls letter spacing, o strength, st outline width, say:0 for big words that are meant to run off the frame
const LS={Figtree:-.038},_w=new Map,wid=(s,f,w=750,n='Figtree',ls=LS[n]||0)=>{const k=s+'|'+w+n;if(!_w.has(k)){C.save();C.letterSpacing='0px';C.font=`${w} 200px ${n}`;_w.set(k,C.measureText(s).width/200);C.restore()}return(_w.get(k)+ls*s.length)*f};
const fit=(s,f,max,w,n,ls)=>Math.min(f,f*max/Math.max(1,wid(s,f,w,n,ls))); // the size at which s is no wider than max
const tx=(s,x,y,f,o={})=>{const{w=750,n='Figtree',c=K.ink,a=0,o:op=1,st:sk=0}=o,ls=o.ls??LS[n]??0;s=String(s);if(!s||op<=0||f<=.5)return 0;const ww=wid(s,f,w,n,ls),l=x-a*ww;C.save();C.globalAlpha*=cl(op);C.font=`${w} 200px ${n}`;C.letterSpacing=ls*200+'px';C.textRendering='geometricPrecision';
 mark('t'+s,l+ww/2,y-f*.35,ww/2);if((o.say??f>=40)&&C.globalAlpha>.95&&C===CV.getContext('2d')){const m=C.getTransform(),q=[[l,y-f*.72],[l+ww,y-f*.72],[l,y],[l+ww,y]].map(([u,v])=>[(m.a*u+m.c*v+m.e)/SCALE,(m.b*u+m.d*v+m.f)/SCALE]);TEXT.push([s,Math.min(...q.map(v=>v[0])),Math.min(...q.map(v=>v[1])),Math.max(...q.map(v=>v[0])),Math.max(...q.map(v=>v[1]))])}
 C.translate(l,y);C.scale(f/200,f/200);if(sk){C.strokeStyle=c;C.lineWidth=sk*200/f;C.lineJoin='round';C.strokeText(s,0,0)}else{C.fillStyle=c;C.fillText(s,0,0)}C.restore();return ww};
// words that arrive one by one: list = [['word', time], ...]. Wraps at o.max, keeps the finished line's place from the start. o.hot colours the last word, o.out is when it leaves, o.lh line height
const wrap=(list,f,o={})=>{const g=f*(o.gap??.235),max=o.max||W*.82,R=[[]];let x=0;for(const q of list){const w=wid(q[0],f,o.w,o.n,o.ls);if(x+w>max&&R.at(-1).length){R.push([]);x=0}R.at(-1).push({s:q[0],at:q[1],x,w});x+=w+g}R.forEach(r=>r.full=r.at(-1).x+r.at(-1).w);return R};
const flow=(t,list,x,y,f,o={})=>{const R=wrap(list,f,o),a=o.a??.5,lh=f*(o.lh||1.12),z=o.out?go(t,o.out,.2,IN):0,n=list.length;let i=0;if(z>=1)return R;R.forEach((r,j)=>r.forEach(q=>{i++;const u=go(t,q.at-.05,o.d||.32);if(u>0)tx(q.s,x-a*r.full+q.x,y+(j-(R.length-1)*(o.va??.5))*lh+(1-u)*f*.32-z*f*.25,f,{...o,a:0,c:i===n&&o.hot?o.hot:o.c,o:u*(1-z)*(o.o??1)})}));return R};
const beat=(s,a,step)=>String(s).split(' ').map((w,i)=>[w,a+i*step]);        // 'Three small words' -> a list for flow(), one word every step seconds
const typed=(s,t,a,b)=>s.slice(0,Math.round(nm(TQ(t),a,b)*s.length)),keys=(s,a,b)=>{for(let i=0;i<s.length;i+=2)if(s[i]!==' ')cue(a+(b-a)*(i+1)/s.length,'key',{i})}; // typing, and its sound

// ---- the voice (narrated styles). Line and word numbers start at 1, as in script.txt
const at=(l,w=1)=>{const v=window.VOICE?.[l-1];if(!v||!v.words.at(w>0?w-1:w))throw Error(`script.txt has no line ${l} word ${w}`);return v.words.at(w>0?w-1:w)[1]}; // when it is spoken. at(3,-1) is the last word of line 3
const end=l=>VOICE[l-1].end,next=l=>VOICE[l]?VOICE[l].t:end(l)+2,MID=l=>(end(l)+next(l))/2; // MID(l): the breath after line l, the place to change scene
const said=(t,l,x,y,f,o={})=>flow(t,VOICE[l-1].words.slice((o.from||1)-1,o.to||99),x,y,f,o);    // a spoken line, each word as it is said
const lines=n=>{if(VOICE.length!==n)throw Error(`this film has a scene for each of ${n} script lines, but script.txt has ${VOICE.length}. Add or remove scenes in film.js to match.`)};
const score=(bpm,drop,stop,hit,o={})=>{const B=60/bpm,s=hit%B;return{bpm,offset:s,drop:s+B*Math.round((drop-s)/B),stop:s+B*Math.round((stop-s)/B),hit,...o}}; // the built-in beat, moved so a beat lands on hit

// ---- logo and end card
const lg=(x,y,s,o={})=>{const i=LOGO,k=s/Math.max(i.naturalWidth||1,i.naturalHeight||1),w=(i.naturalWidth||1)*k,h=(i.naturalHeight||1)*k;C.save();C.globalAlpha*=cl(o.o??1);mark('logo',x,y,s/2);C.drawImage(o.dark&&window.LOGO2||i,x-w/2,y-h/2,w,h);C.restore()}; // centred
const badge=(x,y,s,c='#ffffff')=>{const onDark=!isDark(c);if(onDark&&!window.LOGO2){box(x-s/2,y-s/2,s,s,s*.26,'#ffffff');lg(x,y,s*.72)}else lg(x,y,s,{dark:onDark})}; // the logo next to text of colour c. On a dark or coloured ground it sits on a white tile, unless product.js has logoOnDark
const nameRow=(f,ls,w=850,n)=>{const q=fit(P.name,f,W*.8-ls*1.22,w,n),nw=wid(P.name,q,w,n),tw=ls*1.22+nw;return{f:q,w:tw,lx:X-tw/2+ls/2,nx:X-tw/2+ls*1.22}}; // where logo and name sit side by side
// o: bg colour or function, c text colour, y, w weight, n font, up capitals, pill and pillc colours, tag/url/note times after a
const endCard=(a,b,o={})=>{const c=o.c||(typeof o.bg==='string'?on(o.bg):'#ffffff'),y=o.y||430,T=a+(o.tag??.7),U=a+(o.url??1.25),N=a+(o.note??1.7),ls=o.ls||200,f0=o.f||200,up=s=>o.up?s.toUpperCase():s;
 if(o.cues!==0){cue(a+.04,o.hit||'slam',{db:-4});cue(a+.26,'swipe',{db:-6});cue(U+.08,'pop');cue(N+.1,'sparkle')}
 scn(a,b,t=>{typeof o.bg==='function'?o.bg(t):bg(o.bg||K.brand);const r=nameRow(f0,ls,o.w,o.n),z=1+.03*SI(nm(t,a,b));put(X,Y,z,()=>{C.translate(-X,-Y);const u=o.mark===0?1:BO(nm(t,a-.02,a+.42));if(u>0)put(r.lx,y,u,()=>badge(0,0,ls,c));
  const nm_=up(P.name),q=fit(nm_,r.f,r.w-ls*1.22+2,o.w||850,o.n);let x=r.nx;[...nm_].forEach((ch,i)=>{const v=go(t,a+.12+i*.03,.4);tx(ch,x,y+q*.35+(1-v)*q*.35,q,{w:o.w||850,n:o.n,c,o:v,say:0});x+=wid(ch,q,o.w||850,o.n)});
  if(t>a+.9)tx(nm_,r.nx,y+q*.35,q,{w:o.w||850,n:o.n,c,o:0});
  flow(t,beat(up(P.tagline),T,.08),X,y+ls*.5+122,o.tf||74,{w:o.tw||700,n:o.n,c:o.tc||c,ls:o.n?0:undefined});
  const p=BO(nm(t,U,U+.42)),uf=50,uw=wid(P.url,uf,750)+104;if(p>0)put(X,y+ls*.5+232,p,()=>{box(-uw/2,-52,uw,104,52,o.pill||K.accent);tx(P.url,0,18,uf,{a:.5,c:o.pillc||on(o.pill||K.accent)})});
  if(P.note){const v=go(t,N,.5);tx(P.note,X,y+ls*.5+372+(1-v)*16,30,{a:.5,w:550,c,o:v*.72,ls:-.01})}})})};

// ---- icons, drawn on a 24 by 24 grid
const IC={check:'m5 12.5 4.5 4.500L19 7.500',plus:'M12 5v14M5 12h14',list:'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',bell:'M6 9a6 6 0 1 1 12 0c0 6 2.500 7 2.500 7h-17S6 15 6 9M10 20a2.200 2.200 0 0 0 4 0',chat:'M21 12a8.500 8.500 0 0 1-12.600 7.400L3 21l1.600-5.200A8.500 8.500 0 1 1 21 12z',cal:'M6.500 5h11a3 3 0 0 1 3 3v9.500a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM3.500 10h17M8 3v4M16 3v4',note:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',star:'m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1.100 5.900-5.300-2.900-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8z',mail:'M5.500 5h13A2.500 2.500 0 0 1 21 7.500v9a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500v-9A2.500 2.500 0 0 1 5.500 5zm-2 2 8.500 6.500L20.500 7',bolt:'M13 2.500 5 13.500h6l-1 8 8-11h-6z',lock:'M7.500 11h9a2.500 2.500 0 0 1 2.500 2.500v5a2.500 2.500 0 0 1-2.500 2.500h-9A2.500 2.500 0 0 1 5 18.500v-5A2.500 2.500 0 0 1 7.500 11zM8 11V7.500a4 4 0 0 1 8 0V11',users:'M12.500 8.500a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0M2.500 20a6.500 6.500 0 0 1 13 0M16 5.300a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500',up:'M12 19V5M6 11l6-6 6 6',x:'M6 6l12 12M18 6 6 18',search:'M17.500 10.500a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15.600 15.600 21 21',folder:'M3 7a2 2 0 0 1 2-2h4l2.500 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3.500 2'},_i={};
const icon=(n,x,y,s,c,lw=2)=>{const p=_i[n]??=new Path2D(IC[n]||IC.star);C.save();C.translate(x-s/2,y-s/2);C.scale(s/24,s/24);C.strokeStyle=c;C.lineWidth=lw;C.lineCap=C.lineJoin='round';C.stroke(p);C.restore()}; // centred
const HANDP=new Path2D('M6 14V4a2 2 0 0 1 4 0V9.500a2 2 0 0 1 4 .3 2 2 0 0 1 4 .9 2 2 0 0 1 4 .5v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.86-5.990-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820z');
const hand=(x,y,press=0,s=1,c='#ffffff')=>{C.save();C.translate(x,y);C.scale(3.800*s*(1-.15*press),3.800*s*(1-.15*press));C.translate(-8,-2.500);mark('hand',8,2,10);C.shadowColor='rgba(0,0,0,.3)';C.shadowBlur=14*SCALE;C.shadowOffsetY=6*SCALE;C.fillStyle=c;C.fill(HANDP);C.shadowColor='transparent';C.strokeStyle='#15131f';C.lineWidth=1.500;C.lineJoin='round';C.stroke(HANDP);C.restore()}; // the fingertip is at x,y
const pressAt=(t,a)=>go(t,a-.09,.09,IN)-go(t,a+.02,.22); // 0-1-0 around a click at a, for hand() and buttons
const ripple=(t,a,x,y,c,r=130)=>{const u=nm(t,a,a+.55);if(u>0&&u<1)circ(x,y,r*EO(u),al(c,1-u),7*(1-u)+1)};
const count=(v,x,y,f,o)=>tx(String(Math.round(v)),x,y,f,o);

// ---- a WebGL picture from one shader. vars: names of numbers you pass each frame. The result is drawn like any picture
const shader=(body,vars=[],k=1)=>{const c=document.createElement('canvas');c.width=W*SCALE*k;c.height=H*SCALE*k;const g=c.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false,premultipliedAlpha:false}),p=g.createProgram();
 for(const[y,s]of[[g.VERTEX_SHADER,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[g.FRAGMENT_SHADER,`#version 300 es
precision highp float;out vec4 O;uniform vec2 R;uniform float t,seed;uniform vec3 C0,C1,C2,C3;${vars.map(v=>`uniform float ${v};`).join('')}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float grain(){return h(gl_FragCoord.xy+seed*vec2(17.13,31.7))+h(gl_FragCoord.yx+seed*vec2(5.9,11.3)+91.)-1.;}
${body}`]]){const q=g.createShader(y);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw Error('shader: '+g.getShaderInfoLog(q));g.attachShader(p,q)}
 g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);g.viewport(0,0,c.width,c.height);
 const U=v=>g.getUniformLocation(p,v),L=Object.fromEntries(['t','seed',...vars].map(v=>[v,U(v)]));g.uniform2f(U('R'),c.width,c.height);(P.glow||[K.brand,K.accent,K.ink,K.paper]).forEach((q,i)=>g.uniform3f(U('C'+i),...hex(q).map(v=>v/255)));
 return(t,v={})=>{g.uniform1f(L.t,t);g.uniform1f(L.seed,Math.round(TQ(t)*FPS)%64);for(const k of vars)g.uniform1f(L[k],v[k]??0);g.drawArrays(g.TRIANGLES,0,3);g.finish();return c}};
const sky=(c,o=1)=>{C.save();C.globalAlpha*=o;C.drawImage(c,0,0,W,H);C.restore()};

window.draw=t=>{MK=new Map;CN={};TEXT.length=0;C=CV.getContext('2d');C.setTransform(SCALE,0,0,SCALE,0,0);C.globalAlpha=1;C.globalCompositeOperation='source-over';C.filter='none';bg(K.paper);const q=TQ(t);for(const s of SC)if(q>=s.a&&q<s.b){C.save();s.f(t,q);C.restore()}};
// pictures: loadPic('name','assets/file.png') in film.js's reach as IM.name. product.js pictures load by themselves
const loadPic=async(k,src)=>{const i=new Image();i.src=src;await i.decode().catch(()=>{throw Error('Picture not found: '+src)});return IM[k]=i};
window.before=async()=>{await Promise.all([P.shot&&loadPic('shot',P.shot),P.shotPhone&&loadPic('shotPhone',P.shotPhone),...(P.pictures||[]).map((p,i)=>loadPic('p'+i,p.src||p))]);if(P.logoOnDark)window.LOGO2=await loadPic('logo2',P.logoOnDark);for(const f of PRE)await f()};
