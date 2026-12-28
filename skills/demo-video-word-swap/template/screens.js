// The product's screens. By default this draws a made-up to-do app. To show the real product, put a screenshot in assets/
// and set shot (window, about 3:2) and shotPhone (phone, about 1:2) in product.js. 2400 px wide or more stays sharp in 4K.
const UI=dark=>dark?{bg:'#15161f',side:'#1c1d29',ink:'#f4f5fb',mut:'#8e91a8',row:'#20222f',soft:'#2b2e40',line:'#2e3143'}:{bg:'#ffffff',side:mix(K.brand,'#ffffff',.92),ink:K.ink,mut:mix(K.ink,'#ffffff',.45),row:'#ffffff',soft:mix(K.brand,'#ffffff',.88),line:mix(K.brand,'#ffffff',.82)};
// one row of the list, w wide and 88 high. r = [icon, title, small text]. o.done 0-1 ticks it, o.hot 0-1 outlines it, o.text replaces the title while it is typed
const taskRow=(r,x,y,w,o={})=>{const u=UI(o.dark),d=o.done||0;box(x,y,w,88,20,u.row,{sh:o.hot?34*o.hot:12,shc:al(K.brand,o.hot?.3*o.hot+.08:.08),line:o.hot?mix(u.line,K.brand,o.hot):u.line,lw:1.500+2*(o.hot||0)});box(x+22,y+22,44,44,14,mix(u.soft,K.brand,d));icon(d>.5?'check':r[0],x+44,y+44,24,d>.5?on(K.brand):o.dark?'#ffffff':K.brand,d>.5?3:2);
 const s=o.text??r[1];tx(s,x+86,y+43,22,{w:700,c:u.ink,o:1-.45*d,say:0});tx(r[2],x+86,y+67,15,{w:550,c:u.mut,ls:-.01,say:0});if(d>0&&s)ln(x+86,y+36,x+86+wid(s,22,700)*d,y+36,al(u.ink,.6),2)};
const lights=(x,y)=>['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>dot(x+i*23,y,7,c));
// the main window, 1180 by 760, centred on x,y. o.add 0-1 lets a new row push in, o.text is that row while typed, o.done a list of 0-1 per row, o.press 0-1 the button, o.dark
const WIN={w:1180,h:760,btn:[486,-314]};                       // btn: where the button sits, from the centre
const win=(x,y,s,o={})=>put(x,y,s,()=>{const w=WIN.w,h=WIN.h,l=-w/2,T=-h/2,u=UI(o.dark),R=P.screen;box(l,T,w,h,26,u.bg,{sh:o.sh??70,shc:o.shc||al(mix(K.brand,'#000000',.6),.34)});
 if(IM.shot){pic(IM.shot,l,T,w,h,26,.5,0);return}
 clip(l,T,w,h,26,()=>{rc(l,T,216,h,u.side);lights(l+30,T+32);lg(l+38,T+82,34);tx(P.name,l+62,T+90,fit(P.name,22,140),{w:800,c:u.ink,say:0});P.nav.forEach((n,i)=>{const y=T+128+i*48;if(!i)box(l+14,y,188,42,12,al(K.brand,o.dark?.4:.16));icon(n[0],l+38,y+21,20,i?u.mut:o.dark?'#fff':K.brand);tx(n[1],l+60,y+27,17,{w:i?600:740,c:i?u.mut:u.ink,ls:-.02,say:0})});
  tx(R.title,l+248,T+80,38,{w:800,c:u.ink,say:0});const bw=wid(R.button,20,740)+76,k=1-.07*(o.press||0);put(WIN.btn[0],T+66,k,()=>{box(-bw/2,-28,bw,56,28,K.brand);icon('plus',-bw/2+32,0,22,on(K.brand),2.600);tx(R.button,-bw/2+52,7,20,{w:740,c:on(K.brand),say:0})});
  const a=o.add||0,rx=l+248,rw=w-280;R.rows.slice(0,5).forEach((r,i)=>taskRow(r,rx,T+128+i*104+a*104,rw,{dark:o.dark,done:o.done?.[i]}));if(a>0){C.globalAlpha*=a;taskRow(R.added,rx,T+128-(1-a)*50,rw,{dark:o.dark,hot:o.hot??1,text:o.text,done:o.addDone})}});
 if(o.dark){rr(l,T,w,h,26);C.strokeStyle='#ffffff22';C.lineWidth=2;C.stroke()}},o.r||0,o.o??1);
// a phone, 400 by 820, centred on x,y
const phone=(x,y,s,o={})=>put(x,y,s,()=>{const u=UI(o.dark);box(-212,-422,424,844,66,'#0d0e16',{sh:o.sh??60,shc:o.shc});if(IM.shotPhone){pic(IM.shotPhone,-200,-410,400,820,54,.5,0);return}
 clip(-200,-410,400,820,54,()=>{rc(-200,-410,400,820,u.bg);box(-46,-396,92,26,13,'#0d0e16');tx('9:41',-168,-374,18,{w:750,c:u.ink,say:0});lg(-150,-306,42);tx(P.screen.title,-116,-292,36,{w:800,c:u.ink,say:0});P.screen.rows.slice(0,5).forEach((r,i)=>taskRow(r,-176,-246+i*104,352,{dark:o.dark,done:o.done?.[i]}));box(-150,316,300,64,32,K.brand);tx(P.screen.button,0,356,22,{a:.5,w:740,c:on(K.brand),say:0})})},o.r||0,o.o??1);
// a small card with an icon, a title and a second line. w wide, 120 high, centred
const card=(x,y,s,r,o={})=>put(x,y,s,()=>{const u=UI(o.dark),w=o.w||Math.max(400,wid(r[1],30,740)+190,wid(r[2]||'',19,550)+190);box(-w/2,-60,w,120,28,o.bg||u.bg,{sh:44,line:o.dark?'#ffffff1f':0});box(-w/2+24,-34,68,68,20,o.ic||u.soft);icon(r[0],-w/2+58,0,36,o.icc||(o.dark?'#fff':K.brand));tx(r[1],-w/2+116,-2,30,{w:740,c:o.c||u.ink,say:0});tx(r[2]||'',-w/2+116,28,19,{w:550,c:o.c?al(o.c,.7):u.mut,ls:-.01,say:0})},o.r||0,o.o??1);
