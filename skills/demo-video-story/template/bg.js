// Background: moving lights, dark or light, and a warm dissolve between them. Animate G like any other object.
const G=STATE.light={li:0,gl:1,red:0,sh:0,dim:1};               // li 0 dark - 1 light, gl light strength, red 0-1-0 warm dissolve, sh drift, dim brightness
const bgc=mk(`<canvas width="${W*SCALE}" height="${H*SCALE}" style="left:0;top:0;width:${W}px;height:${H}px"></canvas>`);st.insertBefore(bgc,root);
const gl=bgc.getContext('webgl',{preserveDrawingBuffer:true,antialias:false}),FS=`precision highp float;uniform vec2 R;uniform float t,seed,li,gl,red,sh,dim;uniform vec3 C0,C1,C2;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*9.1)*.08;}
float b(vec2 p,vec2 c,float r){p-=c;return exp(-dot(p,p)/(r*r));}
void main(){vec2 u=gl_FragCoord.xy/R,p=(u-.5)*vec2(1.7778,1.)*(R.x<R.y?vec2(.72,1.25):vec2(1.))+vec2(.8889,.5);vec2 q=p+.10*vec2(sin(t*.7+p.y*3.),cos(t*.55+p.x*2.4))+.05*vec2(sin(t*1.1+p.y*6.),0.);
vec3 d=C0*.03+.012;
d+=gl*(C0*.78*b(q,vec2(.05+sh,1.10),.72)*.85+C1*.86*b(q,vec2(1.82+sh*.6,.80),.55)*.80+C2*.75*b(q,vec2(.95-sh*.7,-.30),.52)*.62+mix(C1,C2,.5)*.72*b(q,vec2(1.85-sh,.05),.38)*.55);
vec3 w=mix(C0,vec3(1),.965);w=mix(w,mix(C2,vec3(1),.55),.80*b(q,vec2(.75,-.18),.55));w=mix(w,mix(C0,vec3(1),.35),.92*b(q,vec2(1.92,.30),.50));w=mix(w,mix(C1,vec3(1),.75),.55*b(q,vec2(1.3,.05),.45));
vec3 c=mix(d,w,li);
float e=fb(p*1.6+vec2(t*.5,0.));vec3 r=mix(C2,mix(C1,C2,.5)*1.1,smoothstep(.5,1.5,q.x));r=mix(r,C1,smoothstep(1.35,1.9,q.x+.3*e));c=mix(c,r,smoothstep(0.,.55,red*1.55-e));
c*=dim;c+=(h(gl_FragCoord.xy+seed*vec2(17.13,31.7))+h(gl_FragCoord.yx+seed*vec2(5.9,11.3)+91.)-1.)*.010;gl_FragColor=vec4(c,1.);}`;
const mkS=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,mkS(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(pr,mkS(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(pr,k);
const UL=Object.fromEntries(['t','seed',...Object.keys(G)].map(k=>[k,U(k)]));gl.uniform2f(U('R'),bgc.width,bgc.height);PRODUCT.glow.forEach((c,i)=>gl.uniform3f(U('C'+i),...[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)/255)));
FRAME.push(t=>{const f=Math.round(t*60);gl.uniform1f(UL.t,f/60);gl.uniform1f(UL.seed,f%64);for(const k in G)gl.uniform1f(UL[k],G[k]);gl.drawArrays(gl.TRIANGLES,0,3);gl.finish()});
