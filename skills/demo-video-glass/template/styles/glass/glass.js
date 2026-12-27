// The glass layer. One shader drawn twice: behind the app screens (background, big word) and in front (logo, cursor, light).
// Glass shapes come from distance maps, so any logo or word can become glass. Move them by changing the numbers in `G`.
import { distance, drawImage, drawText } from '/shapes.js';

const slot = o => ({ x: 960, y: 540, size: 400, alpha: 0, reveal: 1, sweep: -3, bright: 0, turn: 0, front: 1, ...o });
export const G = {
  dark: 0, tint: .8, wave: 0, corner: 0, wipe: -1,       // backdrop: dark 0-1, light waves, corner glow, wipe -1 -> 1 turns dark into light
  echo: 0, echoSize: 500,                                 // soft copies of the logo spreading behind it
  flood: { x: 960, y: 540, r: 0, hole: 0, alpha: 0 },     // a burst of light
  logo: slot(), word: slot({ front: 0 }), sign: slot(), cursor: slot({ size: 130 }),
};
const SLOTS = ['logo', 'word', 'sign', 'cursor'];

const shader = `#version 300 es
precision highp float; precision highp sampler2D;
out vec4 o; uniform vec2 res; uniform float t,pass,unit; uniform vec3 ramp[7],paper;
uniform float dark,tint,wave,corner,wipe,echo,echoSize; uniform vec4 flood; uniform float hole;
uniform sampler2D map[4]; uniform vec4 place[4],look[4],info[4]; // x y width alpha | reveal sweep bright turn | aspect front bevel -
float sq(float x){return x*x;}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 R(float x){x=clamp(x,0.,1.);vec3 c=mix(ramp[0],ramp[1],smoothstep(0.,.22,x));c=mix(c,ramp[2],smoothstep(.18,.42,x));c=mix(c,ramp[3],smoothstep(.4,.58,x));c=mix(c,ramp[4],smoothstep(.55,.72,x));c=mix(c,ramp[5],smoothstep(.69,.87,x));return mix(c,ramp[6],smoothstep(.9,1.,x));}
void lay(inout vec4 a,vec3 c,float k){k=clamp(k,0.,1.);a=vec4(a.rgb*(1.-k)+c*k,a.a*(1.-k)+k);}
vec2 tap(int i,vec2 p,float w,float asp){vec2 u=p/vec2(w,w/asp)+.5,k=clamp(u,.003,.997);vec2 v=(i==0?texture(map[0],k):i==1?texture(map[1],k):i==2?texture(map[2],k):texture(map[3],k)).xy*w;return v+length((u-k)*vec2(w,w/asp));}
void piece(inout vec4 a,int i,vec2 p,float wob){
 float w=place[i].z,al=place[i].w,asp=info[i].x,bevel=w*info[i].z,turn=look[i].w; if(al<.002)return;
 vec2 q=p-place[i].xy; float c=cos(turn),s=sin(turn); vec2 l=vec2(c*q.x+s*q.y,-s*q.x+c*q.y); vec2 d=tap(i,l,w,asp); vec2 u=l/w;
 float glow=exp(-max(d.x,0.)/(w*.05))*(1.-look[i].z)*dark; if(d.x>w*.3)return;
 vec2 e=vec2(max(unit,w*.005),0.),n=vec2(tap(i,l+e,w,asp).y-tap(i,l-e,w,asp).y,tap(i,l+e.yx,w,asp).y-tap(i,l-e.yx,w,asp).y); n/=max(length(n),1e-5);
 float in_=smoothstep(.9*unit,-.9*unit,d.x),rim=exp(min(d.y,0.)/bevel),dir=.5+.5*dot(n,normalize(vec2(.75,.65))),sheen=exp(-sq((u.x*1.6+u.y*.7-look[i].y)*2.3));
 float v=.05+rim*(.26+.62*dir)+sheen*(.62*rim+.24)+.12*(u.x+.5); vec3 g=R(v)+R(.55+.4*dir)*exp(-sq((d.x+1.8*unit)/(1.6*unit)))*.7;
 g+=vec3(1.)*pow(clamp(dot(n,normalize(vec2(-.6,-.8))),0.,1.),6.)*exp(-sq((d.y+bevel*.4)/(bevel*.22)))*.42;
 float x=.3+(u.x+.5)*.56+u.y*.22+.05*sin(t*.9)+wob*.05; vec3 b=mix(R(x),vec3(1.),.10*(1.-rim))+(rim*(dir-.45)*.22); // bright glass, for light backgrounds
 b+=vec3(1.)*pow(clamp(dot(n,normalize(vec2(-.6,-.8))),0.,1.),5.)*rim*.22;
 float seen=smoothstep(0.,.18,look[i].x*1.25-(u.x+.5)),edge=(1.-smoothstep(0.,.4,look[i].x*1.25-(u.x+.5)));
 if(info[i].y>.5&&look[i].z>.5)lay(a,ramp[1]*.5,smoothstep(w*.10,-w*.05,tap(i,l-vec2(0.,w*.05),w,asp).y)*.22*al*seen);
 a.rgb+=R(.42)*glow*.10*al*seen*(1.-in_); lay(a,mix(g,b,look[i].z)+R(.9)*edge*.5*in_*(1.-look[i].z),in_*al*seen);
}
void main(){
 vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),m=res*.5,z=(p-m)/res; vec4 a=vec4(0.);
 float wob=ns(p/res.y*2.1+t*.35)*.5+ns(p/res.y*4.3-t*.3)*.22-.36,fr=dot(z,vec2(.82,.4))+wob*.34,lit=smoothstep(.02,-.02,fr-wipe),D=mix(dark,0.,lit);
 if(pass<.5){
  float cr=pow(length(z*2.)/1.414,2.4); vec3 L=mix(paper,mix(mix(ramp[2],vec3(1.),.62),mix(ramp[5],vec3(1.),.42),smoothstep(-.4,.4,z.x+z.y+.18*sin(t*.8))),cr*tint*.85);
  vec3 K=ramp[0]; float h=1.-p.y/res.y,lob=(.21-.13*cos(z.x*7.2+.4*sin(t*.9)))*min(1.,.42+.36*res.x/res.y),top=max(lob*1.75,.02); K+=R(clamp(1.-h/top,0.,1.)*.86)*wave*smoothstep(1.,.2,h/top);
  vec2 q=(p-res*vec2(1.06,1.12))/min(res.y,res.x*1.1); float cg=1.-length(q*vec2(1.,1.25)+.1*vec2(sin(t*.7),cos(t*.6))+.22*wob)/.92; K+=R(clamp(cg*1.02,0.,.88))*smoothstep(0.,.55,cg)*corner;
  a=vec4(mix(L,K,D),1.);
  if(echo>.002)for(int i=3;i>0;i--){float w=echoSize*pow(1.55,float(i));vec2 d=tap(0,p-place[0].xy,w,info[0].x);float k=smoothstep(w*.10,-w*.02,d.y),e=exp(min(d.y,0.)/(w*.10));a.rgb=mix(a.rgb,R(e*(.62-.10*float(i))+.05),k*echo*(1.-.16*float(i)));}
 }
 for(int i=1;i<4;i++)if(info[i].y==pass)piece(a,i,p,wob); if(info[0].y==pass)piece(a,0,p,wob);
 if(pass>.5&&wipe>-.95&&wipe<.95&&dark>.5){float x=clamp((fr-wipe)/.2+.5,0.,1.);lay(a,mix(paper,R(mix(.95,.3,x)),smoothstep(.1,.4,x)),exp(-sq((fr-wipe-.02)/.085))*1.35);}
 if(pass>.5&&flood.w>.002){float r=length(p-flood.xy)*(1.+.12*wob),x=clamp(1.-r/max(flood.z*1.02,1.),0.,1.);lay(a,R(.30+.62*x+.08*sin(p.y/res.y*3.+t*2.)),smoothstep(flood.z,flood.z*.93-2.,r)*(hole>1.?smoothstep(hole*.72,hole*1.25,r):1.)*flood.w);}
 a.rgb+=(hash(p+floor(t*30.)*7.13)-.5)/255.*2.4*(pass<.5?1.:a.a); a=clamp(a,0.,1.); if(pass>.5)a.rgb=min(a.rgb,vec3(a.a)); o=a;
}`;

const rgb = h => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = h; const n = parseInt(c.fillStyle.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255].map(v => v / 255); };

function layer(pass, maps) {
  const cv = document.createElement('canvas'), k = devicePixelRatio; cv.width = W * k; cv.height = H * k; cv.style.cssText = `inset:0;width:100%;height:100%;z-index:${pass ? 20 : 0};pointer-events:none`;
  pass ? stage.append(cv) : stage.prepend(cv);
  const g = cv.getContext('webgl2', { alpha: !!pass, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!g) throw Error('This browser has no WebGL 2');
  const part = (kind, src) => { const s = g.createShader(kind); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s)); return s; };
  const pr = g.createProgram(); g.attachShader(pr, part(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}')); g.attachShader(pr, part(g.FRAGMENT_SHADER, shader)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(pr)); g.useProgram(pr);
  const at = n => g.getUniformLocation(pr, n);
  maps.forEach((m, i) => { const px = new Float32Array(m.w * m.h * 4); for (let j = 0; j < m.w * m.h; j++) { px[j * 4] = m.d[j] / m.w; px[j * 4 + 1] = m.s[j] / m.w; }
    g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, m.w, m.h, 0, g.RGBA, g.FLOAT, px); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); g.uniform1i(at(`map[${i}]`), i); });
  g.uniform3fv(at('ramp'), B.ramp.flatMap(rgb)); g.uniform3fv(at('paper'), rgb(C.paper)); g.uniform1f(at('pass'), pass); g.uniform1f(at('unit'), k); g.uniform2f(at('res'), cv.width, cv.height); g.viewport(0, 0, cv.width, cv.height);
  return t => {
    g.uniform1f(at('t'), t); for (const n of ['dark', 'tint', 'wave', 'corner', 'wipe', 'echo']) g.uniform1f(at(n), G[n]); g.uniform1f(at('echoSize'), G.echoSize * k / maps[0].inner);
    const f = G.flood; g.uniform4f(at('flood'), f.x * k, f.y * k, f.r * k, f.alpha); g.uniform1f(at('hole'), f.hole * k);
    SLOTS.forEach((n, i) => { const s = G[n], m = maps[i], w = s.size / m.inner; g.uniform4f(at(`place[${i}]`), s.x * k, s.y * k, w * k, s.alpha); g.uniform4f(at(`look[${i}]`), s.reveal, s.sweep, s.bright, s.turn); g.uniform4f(at(`info[${i}]`), m.w / m.h, s.front, m.bevel, 0); });
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
}

export async function glass({ word = B.name, sign = '?' } = {}) {
  const arrow = document.createElement('canvas'); arrow.width = arrow.height = 460; const x = arrow.getContext('2d', { willReadFrequently: true }); x.lineJoin = 'round'; x.lineWidth = 34; x.beginPath(); x.moveTo(110, 110); x.lineTo(212, 372); x.lineTo(258, 262); x.lineTo(368, 216); x.closePath(); x.fill(); x.stroke();
  const wordArt = drawText(word), signArt = drawText(sign, { size: 560 });
  const maps = [[await drawImage(B.logo), 11, .024], [wordArt, 7, .008], [signArt, 11, .035], [arrow, 9, .04]].map(([c, soft, bevel], i) => Object.assign(distance(c, soft), { bevel }, i === 1 ? { inner: 1 - 180 / c.width } : i === 2 ? { inner: 1 - 180 / c.width } : {}));
  G.word.aspect = (maps[1].w - 180) / (maps[1].h - 180);
  const draw = [layer(0, maps), layer(1, maps)]; FILM.onDraw.push(t => draw.forEach(d => d(t)));
  FILM.movers.push(() => [...SLOTS.map(n => { const s = G[n], r = s.size / 2; return s.alpha > .02 ? [s.x - r, s.y - r, s.x + r, s.y + r] : [-9, -9, -9, -9]; }), G.flood.alpha > .02 ? [G.flood.x - G.flood.r, 0, G.flood.x + G.flood.r, 9] : [-9, -9, -9, -9]]);
  return G;
}
