// Page toolkit shared by the demo-video styles. film.js uses these names; you should not need to edit this file.
const Q=new URLSearchParams(location.search),V=Q.get('format')==='reel',SCALE=+(Q.get('scale')||1);
const W=V?1080:1920,H=V?1920:1080,X=W/2,Y=H/2,st=document.getElementById('stage'); // V is true for the vertical version
Object.assign(st.style,{width:W+'px',height:H+'px'});
const dark=c=>{const g=document.createElement('canvas').getContext('2d');g.fillStyle=c;g.fillRect(0,0,1,1);const[r,G,b]=g.getImageData(0,0,1,1).data;return r*.299+G*.587+b*.114<150};
{const c=PRODUCT.colors;for(const k in c)st.style.setProperty('--'+k,c[k]);st.style.setProperty('--on-brand',dark(c.brand)?'#fff':c.ink);st.style.setProperty('--on-accent',dark(c.accent)?'#fff':c.ink)}
gsap.config({force3D:false}); // otherwise Chrome draws moving layers at 1x and they go jagged in 4K
const CUES=[],FRAME=[],STATE={},tl=gsap.timeline({paused:true});Object.assign(window,{CUES,STATE,tl});
const cue=(t,k,o={})=>CUES.push({t:+t.toFixed(3),k,...o});            // a sound whose loudest point lands on t
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const mk=(html,par=st)=>{const d=document.createElement('div');d.innerHTML=html.trim();return par.appendChild(d.firstElementChild)},$=(s,r=st)=>r.querySelector(s),$$=(s,r=st)=>[...r.querySelectorAll(s)];
const lerp=(a,b,u)=>a+(b-a)*u,cl=(u,a=0,b=1)=>Math.min(b,Math.max(a,u)),nm=(t,a,b)=>cl((t-a)/(b-a)),E=n=>gsap.parseEase(n);
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(1227);         // same "random" numbers every time, so every frame matches
const root=mk('<div class="abs" style="inset:0"></div>'),top_=mk('<div class="abs" style="inset:0;z-index:50;pointer-events:none"></div>');
const sc=(a,b)=>{const e=mk('<div class="sc"></div>',root);tl.set(e,{visibility:'visible'},a);if(b)tl.set(e,{visibility:'hidden'},b);return e}; // a scene, on screen from a to b
// Chrome draws 3D-tilted layers at 1x: lay the piece out k times larger and scale it back. Animate the returned box, not el
const hi=(el,k=2)=>{const q=document.createElement('div'),c=getComputedStyle(el);Object.assign(q.style,{position:'absolute',left:c.left==='auto'?0:c.left,top:c.top==='auto'?0:c.top,width:el.offsetWidth+'px',height:el.offsetHeight+'px',transformStyle:'preserve-3d'});el.replaceWith(q);q.appendChild(el);Object.assign(el.style,{position:'absolute',left:0,top:0,zoom:k,transformOrigin:'0 0',transform:`scale(${1/k})`,willChange:'transform'});q.in=el;return q};
// A line of words, centred on x. ws: [['Hello'],['world','g1']]. Shrinks by itself when the text is too wide
const words=(s,g)=>String(s).split(' ').map((w,i,a)=>[w,g&&i===a.length-1?g:'']);
const line=(par,ws,size,y,x=X,max=W*.88)=>{const wrap=mk('<div class="abs" style="inset:0"></div>',par),el=mk(`<div class="ln">${ws.map(q=>`<b class="say ${q[1]||''}">${esc(q[0])}</b>`).join('')}</div>`,wrap),b=$$('b',el);el.style.fontSize=size+'px';
 const wide=()=>b.reduce((a,e)=>a+e.offsetWidth-size*.16,0)+size*.25*(b.length-1),n=wide();if(n>max){size*=max/n;el.style.fontSize=size+'px'}el.style.top=y-size*.6+'px';
 let p=0;const pos=[],xs=[];b.forEach(e=>{const w=e.offsetWidth-size*.16;pos.push([p,w]);e.style.left=p+'px';xs.push(x-(p+w)/2);p+=w+size*.25});return{wrap,el,b,pos,xs,size,y}};
// word i appears at t. all=true keeps the whole line centred from the start, otherwise it re-centres as it grows
const show=(L,i,t,k='word',all)=>{const s=L.size;tl.fromTo(L.b[i],{y:s*.45,opacity:0,filter:'blur(16px)'},{y:0,opacity:1,filter:'blur(0px)',duration:.36,ease:'power3.out'},t-.04);if(i===0||all)tl.set(L.el,{x:all?L.xs[L.xs.length-1]:L.xs[0]},Math.max(0,t-.05));else tl.to(L.el,{x:L.xs[i],duration:Math.min(.36,t-L.last-.01),ease:'power3.inOut'},t-.14);L.last=t;if(k)cue(t+.03,k,{i})};
const hide=(L,t,s=.4,d=.24)=>tl.to(L.wrap,{scale:s,opacity:0,filter:'blur(14px)',duration:d,ease:'power2.in'},t);
const rise=(e,t,o={})=>tl.fromTo(e,{opacity:0,y:o.y??70,scale:o.s??.9,filter:'blur(14px)'},{opacity:1,y:0,scale:1,filter:'blur(0px)',duration:o.d??.46,ease:'power3.out'},t);
const gone=(e,t,o={})=>tl.to(e,{opacity:0,scale:o.s??.9,filter:'blur(12px)',duration:o.d??.24,ease:'power2.in'},t);
// pointer: go() moves the fingertip to x,y; press() clicks
const hand=u=>`<svg viewBox="-1 0 26 25" width="92" height="92"><path d="M6 14V${u?4:8.6}a2 2 0 0 1 4 0V9.5a2 2 0 0 1 4 .3 2 2 0 0 1 4 .9 2 2 0 0 1 4 .5v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82z" fill="#fff" stroke="#15131f" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 9.500v2.300M14 9.800v2M18 10.700v1.400" stroke="#15131f" stroke-width="1.500" stroke-linecap="round"/></svg>`;
const cursor=()=>{const e=mk(`<div class="cur">${hand(1)}</div>`,top_);tl.set(e,{opacity:0},0);return e},go=(c,t,x,y,d=.5,ease='power3.inOut')=>tl.to(c,{x:x-32,y:y-14,duration:d,ease},t);
const press=(c,t,k='click')=>{tl.to(c,{scale:.84,duration:.07,ease:'power2.in'},t-.07).to(c,{scale:1,duration:.3,ease:'back.out(3)'},t);cue(t,k)};
// where an element sits on the stage at time t (so the pointer hits it whatever the layout)
const spot=(el,t)=>{tl.seek(t);const r=el.getBoundingClientRect();tl.seek(0);return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]};
const type=(el,s,a,b,snd=true)=>{FRAME.push(t=>{el.textContent=s.slice(0,t<a?0:Math.round(nm(t,a,b)*s.length))});if(snd)for(let i=0;i<s.length;i+=2)if(s[i]!==' ')cue(a+(b-a)*i/s.length,'key',{i})};
const ICONS={check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',plus:'<path d="M12 5v14M5 12h14"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',bell:'<path d="M6 9a6 6 0 1 1 12 0c0 6 2.500 7 2.500 7h-17S6 15 6 9M10 20a2.200 2.200 0 0 0 4 0"/>',chat:'<path d="M21 12a8.500 8.500 0 0 1-12.600 7.400L3 21l1.600-5.200A8.500 8.500 0 1 1 21 12z"/>',cal:'<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/>',note:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>',star:'<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1.100 5.900-5.300-2.900-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="m3.500 7 8.500 6.500L20.500 7"/>',bolt:'<path d="M13 2.500 5 13.500h6l-1 8 8-11h-6z"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2.500"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>',users:'<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 5.300a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"/>'};
const ic=n=>`<span class="ico"><svg viewBox="0 0 24 24">${ICONS[n]||ICONS.star}</svg></span>`,lights='<div class="tl"><i></i><i></i><i></i></div>',logo=(s='',src=PRODUCT.logo)=>`<img src="${src}" style="object-fit:contain;${s}">`;
window.draw=t=>{tl.seek(t,false);for(const f of FRAME)f(t)};
const film=(dur,o={})=>{window.FILM={dur,...o};tl.set({},{},dur+.5)}; // call once at the end of film.js
