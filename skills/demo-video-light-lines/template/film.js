// Light-lines film: soft beams over black, outlines that draw themselves, and sheets of glass that come apart. Music-led, no voice.
const BPM=120,b=n=>n*60/BPM,WH='#f6f6ff',GL=P.glow||[K.brand,'#8f7bff',K.accent,K.ink],LO=GL[0],HI=GL[1],WARM=GL[2];
// beams: k how bright, warm how much of the third colour, tilt turns them, calm 1 leaves only a low haze
const beams=shader(`float band(vec2 p,vec2 a,vec2 b,float w){vec2 d=normalize(b-a),q=p-a;return exp(-pow(abs(q.x*d.y-q.y*d.x)/w,2.6));}
float spot(vec2 p,vec2 c,vec2 r){vec2 q=(p-c)/r;return exp(-dot(q,q));}
void main(){vec2 u=gl_FragCoord.xy/R,p=u*vec2(1.7778,1.);p+=.035*vec2(sin(t*.62+p.y*3.1),cos(t*.53+p.x*2.3));vec2 m=vec2(.889,.5);float c=cos(tilt),s=sin(tilt);p=mat2(c,-s,s,c)*(p-m)+m;
vec3 k=C3*.9;float dr=.05*sin(t*.4);k+=C0*1.05*band(p,vec2(-.1,.80+dr),vec2(.75,-.25),.17);k+=mix(C0,C1,.75)*.95*band(p,vec2(.10,1.25+dr),vec2(1.15,-.10),.115)*smoothstep(1.4,.3,p.x);
k+=mix(C0,C1,.5)*.8*band(p,vec2(.95,1.25),vec2(1.95,-.05+dr),.14);k+=C2*warm*.62*band(p,vec2(1.15,1.22),vec2(2.0,.35+dr),.085);k+=C1*.25*spot(p,vec2(.5,.0),vec2(.5,.22));
vec3 q=C3*.8+C0*.34*spot(p,vec2(.9,-.15),vec2(1.,.42))+C0*.16*spot(p,vec2(1.6,.9),vec2(.6,.35));k=mix(k,q,calm);k=mix(k,vec3(1.)-exp(-k*1.35),.5)*bright;k+=grain()*.014;O=vec4(k,1.);}`,['bright','warm','tilt','calm'],.5);
const LT=(t,bright,warm=1,calm=0,tilt=0)=>{bg('#000000');sky(beams(t,{bright,warm,tilt,calm}))};
// an outline that draws itself: a bright head runs round the box and leaves a glowing line. u 0-1. c colour
const perim=(w,h,r)=>2*(w+h)-8*r+6.2832*r,trace=(x,y,w,h,r,u,c=WH,o={})=>{if(u<=0)return;const L=perim(w,h,r),a=o.a??1,run=(lw,col,bl,from,to)=>{C.save();C.shadowColor=al(col,1);C.shadowBlur=bl*SCALE;C.strokeStyle=col;C.lineWidth=lw;C.lineCap='round';C.setLineDash([Math.max(.01,(to-from)*L),L*2]);C.lineDashOffset=-from*L;rr(x,y,w,h,r);C.stroke();C.restore()};C.save();C.globalAlpha*=a;run(7,al(c,.22),26,0,u);run(o.lw||2.6,al(c,.85),10,0,u);const h0=Math.max(0,u-.09);if(u<1)run(5,'#ffffff',22,h0,u);C.restore();mark('trace'+x+w,x+w*cl(u*2),y+h*cl(u*2-1))};
// a light that keeps circling a finished outline. p is its place, 0-1
const glint=(x,y,w,h,r,p,c,a=1)=>{const L=perim(w,h,r);C.save();C.globalAlpha*=a;C.shadowColor=c;C.shadowBlur=24*SCALE;C.strokeStyle='#ffffff';C.lineWidth=4;C.lineCap='round';C.setLineDash([L*.10,L*.90]);C.lineDashOffset=-((p%1)+1)%1*L;rr(x,y,w,h,r);C.stroke();C.restore()};
const glass=(x,y,w,h,r,a=1)=>{C.save();C.globalAlpha*=a;rr(x,y,w,h,r);C.fillStyle=grad(x,y,x+w,y+h,al(mix(LO,'#ffffff',.3),.20),al(mix(LO,'#000000',.6),.42));C.fill();C.restore()};
const soft=(t,l,y,f,o={})=>flow(t,l,X,y,f,{w:640,c:WH,d:.5,...o});

// ===== 1 · A question in the light (beats 0-4.6)
const c=P.chore,A1=b(4.8),TAP=i=>b(6.6)+i*b(.72),LASTTAP=TAP(c.count-1),OFF=LASTTAP+b(1.4);
scn(0,A1+.3,t=>{const o=IN(nm(t,A1-.15,A1+.2));LT(t,.95*SI(nm(t,0,.9)));put(X,Y,1+.05*nm(t,0,A1)+.4*o,()=>flow(t,beat(P.ask,b(.8),.16),0,50,150,{w:640,c:WH,d:.5}),0,1-o)});
cue(b(.8),'bloom',{db:-3});P.ask.split(' ').forEach((_,i)=>cue(b(.8)+i*.16,'word',{i,db:-4}));
// ===== 2 · The tedious way: the same box, tapped again and again, while a number climbs
const bw=1060,bh=230,bx=230,by=Y-60;
scn(A1,OFF+.35,t=>{const off=IN(nm(t,OFF,OFF+.3)),fl=P.chore.count;LT(t,.62*(1-off),1,.25,.25);const n=Array.from({length:fl},(_,i)=>TAP(i)).filter(a=>TQ(t)>=a).length,a=1-off;C.save();C.globalAlpha=a;soft(t,beat(c.line,A1+.1,.12),250,84);
 const hit=Math.max(0,...Array.from({length:fl},(_,i)=>pressAt(t,TAP(i))));put(bx+bw/2,by+bh/2,1-.025*hit,()=>{glass(-bw/2,-bh/2,bw,bh,44,go(t,A1+.3,.5));C.fillStyle=al(HI,.30*hit);rr(-bw/2,-bh/2,bw,bh,44);C.fill();trace(-bw/2,-bh/2,bw,bh,44,IO(nm(t,A1+.05,A1+.85)),WARM);if(t>A1+.85)glint(-bw/2,-bh/2,bw,bh,44,t*.35,WARM,.9);tx(c.label,-bw/2+70,-6,70,{w:680,c:WH,o:go(t,A1+.45,.4)});tx(c.sub,-bw/2+72,58,38,{w:520,c:al(WH,.6),o:go(t,A1+.55,.4)})});
 const px=bx+bw-210,py=by+bh/2+20;Array.from({length:fl},(_,i)=>ripple(t,TAP(i),px,py,WARM,190));if(t>A1+.6){dot(px,py,44-9*hit,al('#ffffff',.55+.25*hit));circ(px,py,46-9*hit,'#ffffffcc',3)}
 if(n)put(1590,Y+50,1+.18*hit,()=>{C.shadowColor=WARM;C.shadowBlur=50*SCALE;tx(String(n),0,150,440,{a:.5,w:850,c:WARM})});C.restore()});
cue(A1+.2,'swipe',{db:-4});for(let i=0;i<c.count;i++)cue(TAP(i),'click',{db:i*.3-3});cue(OFF+.1,'bloom',{db:-4});
// ===== 3 · Lights out
const DROP=OFF+b(5);scn(OFF+.3,DROP,t=>{LT(t,.5,0,1);const o=nm(t,DROP-.12,DROP);put(X,Y,1+.03*nm(t,OFF,DROP),()=>flow(t,beat(P.sigh,OFF+b(1),.17),0,34,96,{w:600,c:WH,d:.6}),0,1-o)});
cue(DROP-.05,'rise');
// ===== 4 · The light comes back with the product
const Z4=DROP+b(4);scn(DROP,Z4+.3,t=>{const f=Math.exp(-(t-DROP)*5),o=IN(nm(t,Z4-.1,Z4+.25));LT(t,1+1.6*f,1,0,-.12*(1-EO(nm(t,DROP,DROP+1.4))));glow(X,400,900,HI,.55*f+.18);put(X,Y,1+.04*nm(t,DROP,Z4)+.5*o,()=>{const u=EO(nm(t,DROP-.02,DROP+.5));put(0,-150,lerp(1.5,1,u),()=>{dot(0,0,150,al(mix(LO,'#000000',.35),.85));lg(0,0,150,{dark:1})});C.save();C.rotate(-1.57);C.translate(150,0);trace(-150,-150,300,300,150,IO(nm(t,DROP,DROP+.6)),WH);glint(-150,-150,300,300,150,t*.45,HI);C.restore();tx(P.name,0,190+(1-go(t,DROP+.12,.5))*50,fit(P.name,210,1500,850),{a:.5,w:850,c:WH,o:go(t,DROP+.12,.4)});},0,1-o)});
cue(DROP,'slam',{db:-3});cue(DROP+.25,'sparkle');
// ===== 5 · The window draws itself, one line typed in it
const Z5=Z4+b(6.5),ws=1.06,ww=WIN.w*ws,wh=WIN.h*ws,wy=640;
const inside=(t,u,add,txt)=>{C.save();C.globalAlpha*=u;win(X,wy,ws,{dark:1,sh:0,add,text:txt,hot:1});C.restore()};
scn(Z4+.05,Z5+.2,t=>{LT(t,.72,.8,.12,.12);soft(t,beat(P.see,Z4+b(.4),.13),172,104,{out:Z5-.1});const k=1+.03*nm(t,Z4,Z5);put(X,wy,k,()=>{C.translate(-X,-wy);inside(t,go(t,Z4+.65,.6),go(t,Z4+b(2.6),.45),typed(P.screen.added[1],t,Z4+b(3),Z4+b(4.6)));trace(X-ww/2,wy-wh/2,ww,wh,28,IO(nm(t,Z4+.1,Z4+.95)),HI);if(t>Z4+.9)glint(X-ww/2,wy-wh/2,ww,wh,28,t*.3,HI)});
 const g=Z4+b(2.4),[hx,hy]=[X+WIN.btn[0]*ws,wy+WIN.btn[1]*ws],m=IO(nm(t,g-.6,g));ripple(t,g,hx,hy,WH,170);if(t>g-.6&&t<Z5-.2)hand(lerp(1850,hx,m),lerp(1000,hy+8,m),pressAt(t,g),1.1)});
cue(Z4+.35,'swipe');cue(Z4+b(2.4),'click');keys(P.screen.added[1],Z4+b(3),Z4+b(4.6));cue(Z4+b(4.8),'ding');
// ===== 6 · Three sheets of glass lift apart
const Z6=Z5+b(7);scn(Z5,Z6+.2,t=>{LT(t,.85,1,.05,-.1);const o=IN(nm(t,Z6-.12,Z6+.12)),sp=EX(nm(t,Z5+.1,Z5+1.2)),n=P.layers.length;P.layers.forEach((l,i)=>{const k=i-(n-1)/2,w=760,h=470,x=X+k*lerp(20,520,sp),y=Y+40+k*lerp(14,-70,sp)+8*Math.sin(t*1.3+i),on_=Z5+b(1.6)+i*b(1.3),lit=go(t,on_,.5);C.save();C.globalAlpha=1-o;C.translate(x,y);C.transform(lerp(1,.80,sp),lerp(0,-.16,sp),0,1,0,0);mark('s'+i,0,0,400);C.save();C.globalAlpha*=.92;rr(-w/2,-h/2,w,h,40);C.fillStyle=mix(mix(GL[3],LO,.18),LO,.18*lit);C.fill();C.restore();glass(-w/2,-h/2,w,h,40);trace(-w/2,-h/2,w,h,40,IO(nm(t,Z5+i*.1,Z5+.8+i*.1)),mix(HI,WARM,lit));if(lit>.5)glint(-w/2,-h/2,w,h,40,t*.4+i*.3,WARM,lit);tx(l[0],-w/2+60,-20,100,{w:760,c:WH,o:.35+.65*lit});tx(l[1],-w/2+64,54,50,{w:560,c:mix(WH,WARM,.6),o:lit});C.restore()})});
cue(Z5+.4,'whoosh');P.layers.forEach((_,i)=>{cue(Z5+b(1.6)+i*b(1.3)+.05,'pop',{i:i*3});cue(Z5+b(1.6)+i*b(1.3)+.2,'ding',{i:i*3,db:-5})});
endCard(Z6+.1,Z6+b(8),{bg:t=>LT(t,.9*go(t,Z6+.1,.8),1),c:WH,pillc:K.ink});
film(Z6+b(8),{music:{bpm:BPM,offset:0,drop:DROP,stop:Z6,hit:Z6+.1}});
