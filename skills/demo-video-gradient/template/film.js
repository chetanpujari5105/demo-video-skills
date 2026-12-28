// Gradient film: one soft light does all the work. It is a cloud, then the glow of a box, then a ball, then a curtain, then a sunrise.
// Line 1 of script.txt is the cloud, 2 the box, 3 the ball, 4 three cards, 5 the curtain, 6 the sunrise, 7 the end card.
lines(7);
const WH='#ffffff',GD=(P.glow||[])[3]||K.ink;
// the light: how much of each shape there is (cloud, pill, ball, curtain, rise), then flute = ribbed glass, amp = strength, sp = size
const light=shader(`float seg(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
vec3 ramp(float v){v=clamp(v,0.,1.);vec3 c=mix(C3,C0,smoothstep(.02,.38,v));c=mix(c,C1,smoothstep(.34,.66,v));c=mix(c,C2,smoothstep(.62,.86,v));return mix(c,vec3(1.),smoothstep(.86,1.05,v)*.85);}
void main(){vec2 u=gl_FragCoord.xy/R,p=(u-.5)*vec2(1.7778,1.);float s=t*.35;vec2 q=p;if(flute>0.){float w=.052,k=fract(q.x/w)-.5;q.x-=k*w*2.6*flute;q.y+=k*.02*flute;}
float w1=n(q*2.1+vec2(s,-s*.7)),w2=n(q*3.7-vec2(s*.8,s)+w1*1.6);float v=0.;
v+=cloud*(smoothstep(.95,.05,length((q-vec2(.42+.08*sin(s*2.),-.18))*vec2(.8,1.05)))*(.55+.75*w2)*1.02);
float d=seg(p-vec2(0.,.0),vec2(.56,.085)*sp,.085*sp);v+=pill*(exp(-max(d,0.)*7.5)*(.62+.5*w2)*step(0.,d));
float r=length(p)/(.255*sp);v+=ball*(r<1.?(.30+.85*pow(r,2.4)*(.55+.6*w1)+.25*smoothstep(.5,-.6,p.y/.25)):.85*exp(-(r-1.)*3.1)*(.45+.6*w1));
float c=.5+.5*sin(q.x*3.1+s*2.+w1*1.8);v+=curt*(smoothstep(.75,-.45,q.y+.30*c+.13)*(.55+.55*w2)*1.12);
float h0=length((p-vec2(0.,-2.02+sp))*vec2(.62,1.));v+=rise*(h0<.72?.0:exp(-(h0-.72)*3.6)*(1.02+.12*w1));
vec3 col=ramp(v*amp);if(rise>0.&&h0<.72)col=mix(col,C3*.55,rise);col+=grain()*.012;O=vec4(col,1.);}`,['cloud','pill','ball','curt','rise','flute','amp','sp'],.6);
const S=[0,at(2)-.14,at(3)-.16,at(4)-.16,at(5)-.14,at(6)-.16,at(7)-.12],T=t=>i=>IO(nm(t,S[i]-.22,S[i]+.42)); // T(t)(i) is how far the change into scene i has come
const lit=t=>{const g=T(t),w=[1-g(1),g(1)-g(2),g(2)-g(3),0,g(4)-g(5),g(5)],u=SI(nm(t,0,.8));sky(light(t,{cloud:Math.max(w[0],.42*(g(3)-g(4))),pill:w[1],ball:w[2],curt:w[4],rise:w[5],flute:w[4],amp:u,sp:lerp(.75,1,g(1))*(1+.05*Math.sin(t*2.4)*(1-g(5)))}))};
const word=(t,l,x,y,f,o={})=>said(t,l,x,y,f,{w:700,c:WH,d:.5,...o}),leave=(t,i,f)=>{const o=IN(nm(t,S[i]-.2,S[i]+.02));if(o<1)put(X,Y,1+.05*o,()=>{C.translate(-X,-Y);f()},0,1-o)};
scn(0,S[6]+.05,lit);
// ===== 1 · Things drift by, out of focus, while the line is said
scn(0,S[1]+.05,t=>leave(t,1,()=>{const ps=P.things;ps.forEach((s,i)=>{const a=.15+i*.13,u=go(t,a,.8),z=.5+hash(i)*.8,x=1130+((i*271)%500)+Math.sin(t*.8+i)*18,y=150+(i/ps.length)*820-22*(t-a)*z;if(u>0)blur(Math.abs(z-.95)*13,()=>tx(s,x,y,44+30*z,{a:.5,w:600,c:al(WH,.35+.5*z),o:u,say:0}))});word(t,1,130,560,146,{a:0,max:1000,w:750})}));
VOICE[0].words.forEach((w,i)=>i%2||cue(w[1],'bloom',{i,db:-9}));cue(.2,'bloom');
// ===== 2 · A box, and one of them typed into it
const TY=at(2,-1)+.15;scn(S[1]-.05,S[2]+.05,t=>{const u=go(t,S[1],.5),o=IN(nm(t,S[2]-.2,S[2]+.02));word(t,2,X,270,120,{o:1-o});const w=1210,h=184,sh=XIO(nm(t,S[2]-.26,S[2]+.05));put(X,Y,lerp(.8,1,u),()=>{const W2=lerp(w,h*2.4,sh),H2=lerp(h,h*2.4,sh);box(-W2/2,-H2/2,W2,H2,H2/2,mix(GD,'#000000',.25),{line:al(WH,.35),lw:2.5});C.globalAlpha=1-sh;const s=typed(P.write,t,TY,TY+.45);icon('plus',-w/2+96,0,58,al(WH,.8));tx(s,-w/2+160,24,68,{w:600,c:WH,say:0});if(TQ(t)%.8<.5)rc(-w/2+166+wid(s,68,600),-38,5,76,WH);const k=pressAt(t,TY+.52);put(w/2-92,0,1-.14*k,()=>{dot(0,0,60,WH);icon('up',0,0,56,K.ink,2.6)})},0,u)});
cue(S[1]+.05,'whoosh',{db:-3});keys(P.write,TY,TY+.45);cue(TY+.52,'click');
// ===== 3 · Everything falls into the ball
scn(S[2]-.02,S[3]+.05,t=>leave(t,3,()=>{const a=S[2],c=nm(t,at(3,2)-.15,at(3,-1)+.35);P.things.forEach((s,i)=>{const q=IO(nm(t,a+.15+i*.07,a+.85+i*.07)),an=i/P.things.length*6.2832+t*.35+q*1.4,r=lerp(900,120,q);if(q<1)tx(s,X+Math.cos(an)*r*1.15,Y+Math.sin(an)*r*.72,lerp(60,16,q),{a:.5,w:600,c:WH,o:go(t,a,.3)*(1-nm(q,.8,1)),say:0})});put(X,Y,BO(nm(t,a+.05,a+.5)),()=>badge(0,0,190,WH));word(t,3,X,985,96)}));
P.things.forEach((_,i)=>cue(S[2]+.8+i*.07,'tick',{i,db:-3}));cue(S[2]+.12,'drop',{db:-2});
// ===== 4 · Three cards
scn(S[3]-.02,S[4]+.05,t=>leave(t,4,()=>{const n=3,cw=480,gp=50;P.kinds.slice(0,3).forEach((k,i)=>{const a=at(4,i+1)-.1,u=BO(nm(t,a,a+.45)),x=X+(i-1)*(cw+gp),y=Y+Math.sin(t*1.6+i*1.2)*9;put(x,y+(1-u)*160,lerp(.8,1,u),()=>{C.save();C.shadowColor=al((P.glow||[])[1]||K.brand,.65);C.shadowBlur=90*SCALE;rr(-cw/2,-300,cw,600,60);C.fillStyle=grad(0,-300,0,300,mix(GD,K.brand,.55),mix(GD,'#000000',.1));C.fill();C.restore();rr(-cw/2,-300,cw,600,60);C.strokeStyle=al(WH,.28);C.lineWidth=2.5;C.stroke();dot(-cw/2+110,-178,60,WH);icon(k[0],-cw/2+110,-178,62,K.brand,2.2);tx(k[1],-cw/2+52,150,fit(k[1],116,cw-100,750),{w:750,c:WH});tx(k[2],-cw/2+56,222,42,{w:500,c:al(WH,.75)})},(1-u)*.1,nm(t,a,a+.15))})}));
[1,2,3].forEach(i=>{cue(at(4,i)-.02,'pop',{i:i*2});cue(at(4,i)+.12,'ding',{i:i*3,db:-6})});
// ===== 5 · The curtain
scn(S[4]-.02,S[5]+.05,t=>leave(t,5,()=>{const f=190;[[1,2,430],[3,4,690]].forEach(([p,q,y])=>{word(t,5,X,y,f,{from:p,to:q,w:800});const a=at(5,q)+.32,w=wid(VOICE[4].words[q-1][0],f,800),l=X+wid(VOICE[4].words.slice(p-1,q).map(v=>v[0]).join(' '),f,800)/2-w;if(t>a)ln(l-14,y-f*.30,l-14+(w+10)*go(t,a,.22),y-f*.30,WH,15)})}));
cue(S[4]+.1,'whoosh');cue(at(5,2)+.42,'swipe',{db:-2});cue(at(5,4)+.42,'swipe',{db:-2,i:2});
// ===== 6 · Sunrise
scn(S[5]-.02,S[6]+.05,t=>leave(t,6,()=>word(t,6,X,470,210,{w:750})));cue(S[5]+.3,'bloom');
// ===== 7 · End card, over the same sunrise
const E0=S[6],END=end(7)+3.4;endCard(E0,END,{bg:t=>sky(light(t,{rise:1,amp:.92,sp:lerp(1,.84,IO(nm(t,S[6],S[6]+1)))})),c:WH,pill:WH,pillc:K.ink,y:360,tag:.9,url:1.4,note:1.8,hit:'bloom'});
film(END,{music:score(96,S[2],S[6],E0,{soft:1})});
