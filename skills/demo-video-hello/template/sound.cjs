// Builds out/sound.wav: every effect's loudest point sits on its picture cue, result is -14 LUFS.
// With a voice, music and effects stay about 19 dB under it while it speaks, so every word is easy to follow.
// All built-in sounds are made here from maths, so there is nothing to license. To use your own: sfx/<kind>.wav (or mp3) replaces one effect, music/<any file> replaces the built-in beat.
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process'),R=48000;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647*2-1;
const make=(d,f)=>{const x=new Float64Array(Math.round(d*R));for(let i=0;i<x.length;i++)x[i]=f(i/R);return x};
const modes=(d,ms,noise=0)=>make(d,t=>ms.reduce((a,[f,g,q])=>a+g*Math.sin(6.28318*f*t)*Math.exp(-t/q),0)*Math.min(1,t/.0008)+noise*rnd()*Math.exp(-t/.003));
// band-passed noise whose pitch moves from f0 to f1 (state variable filter)
const air=(d,f0,f1,env,q=.7)=>{let l=0,b=0;return make(d,t=>{const f=2*Math.sin(Math.PI*Math.min(9000,f0*Math.pow(f1/f0,t/d))/R),h=rnd()-l-q*b;b+=f*h;l+=f*b;return b*env(t/d)})};
const sweep=(d,f0,f1,k,q)=>{let p=0;return make(d,t=>{p+=6.28318*(f1+(f0-f1)*Math.exp(-t/k))/R;return Math.sin(p)*Math.exp(-t/q)*Math.min(1,t/.002)})};
const add=(...a)=>{const x=new Float64Array(Math.max(...a.map(v=>v.length)));a.forEach(v=>v.forEach((s,i)=>x[i]+=s));return x},bell=u=>Math.exp(-((u-.45)**2)/.028)*Math.min(1,u*12)*Math.min(1,(1-u)*8),up=n=>2**(n/12);
// kind: [level in dB of its loudest moment, how to make it (i = the cue's number)]
const KIT={
 word:[-17,i=>modes(.16,[[540*up([0,3,7,5][i%4]),1,.030],[1420*up([0,3,7,5][i%4]),.35,.014],[2900,.12,.006]],.12)],
 tick:[-19,i=>modes(.09,[[1250*up(i),1,.014],[3100*up(i),.4,.006]],.1)],
 key:[-23,i=>modes(.08,[[1700+(i*379)%700,1,.007],[420+(i*97)%90,.7,.012]],.7)],
 click:[-13,()=>{const a=modes(.12,[[2300,1,.005],[950,.8,.010],[260,.5,.016]],.9),b=modes(.06,[[2900,.45,.004]],.4),x=new Float64Array(a.length+4000);a.forEach((v,i)=>x[i]+=v);b.forEach((v,i)=>x[i+3600]+=v);return x}],
 pop:[-14,i=>sweep(.18,300*up(i%8),980*up(i%8),.030,.035)],
 whoosh:[-16,i=>air(.55,i%2?2400:350,i%2?420:2600,bell)],
 swipe:[-17,()=>air(.32,900,5200,bell,.5)],
 rise:[-15,()=>air(1.1,260,6500,u=>u**3*Math.min(1,(1-u)*30),.45)],
 drop:[-9,()=>add(sweep(.5,170,48,.045,.15),air(.12,900,200,u=>(1-u)**3))],
 slam:[-8,()=>add(sweep(1.1,140,40,.06,.34),air(.6,2600,160,u=>(1-u)**4),modes(.5,[[196,.25,.2],[392,.12,.15]]))],
 ding:[-15,i=>modes(1.2,[[880*up(i),1,.30],[1760*up(i),.4,.18],[2637*up(i),.25,.10],[4180*up(i),.08,.05]],.05)],
 done:[-13,()=>{const a=modes(1.3,[[659,1,.22],[1318,.35,.12]],.05),b=modes(1.3,[[988,1,.34],[1976,.4,.18]],.05),x=new Float64Array(a.length+5200);a.forEach((v,i)=>x[i]+=v*.8);b.forEach((v,i)=>x[i+5200]+=v);return x}],
 confetti:[-14,()=>add(sweep(.14,240,1100,.02,.03),make(.9,t=>rnd()>.996-.01*Math.exp(-t/.2)?rnd()*Math.exp(-t/.28)*2:0))],
 sparkle:[-20,()=>{const x=new Float64Array(R);[0,3,7,12,16,19].forEach((n,k)=>modes(.6,[[2093*up(n),.8-.08*k,.13]]).forEach((v,i)=>x[i+k*2300]+=v));return x}],
 bloom:[-14,()=>add(air(1,180,1900,bell),sweep(.9,60,120,.3,.4))]};
const wav=(f,l,r)=>{const n=l.length,b=Buffer.alloc(44+n*8);b.write('RIFF');b.writeUInt32LE(36+n*8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(3,20);b.writeUInt16LE(2,22);b.writeUInt32LE(R,24);b.writeUInt32LE(R*8,28);b.writeUInt16LE(8,32);b.writeUInt16LE(32,34);b.write('data',36);b.writeUInt32LE(n*8,40);for(let i=0;i<n;i++){b.writeFloatLE(l[i],44+i*8);b.writeFloatLE(r[i],48+i*8)}fs.writeFileSync(f,b)};
const ff=a=>{const r=spawnSync('ffmpeg',['-hide_banner','-nostdin',...a],{maxBuffer:1<<30});if(r.status!==0)throw Error('ffmpeg could not process the sound: '+String(r.stderr).slice(-300));return r};
const load=(f,ch=1)=>{const b=ff(['-v','error','-i',f,'-ac',String(ch),'-ar',String(R),'-f','f32le','-']).stdout;return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+(b.length>>2<<2)))};
const own=(dir,re)=>fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>re.test(f)&&/\.(wav|mp3|m4a|aac|flac|ogg|aif|aiff)$/i.test(f)).sort().map(f=>path.join(dir,f))[0]:0;
const meter=f=>{const e=String(ff(['-i',f,'-af','ebur128=peak=true','-f','null','-']).stderr),g=re=>+[...e.matchAll(re)].pop()[1];return[g(/I:\s+(-?[\d.]+) LUFS/g),g(/Peak:\s+(-?[\d.]+|-inf)/g)]};
const rms=(x,a,b)=>{let s=0;for(let i=a;i<b;i++)s+=x[i]*x[i];return Math.sqrt(s/Math.max(1,b-a))};
// The built-in beat. {bpm, offset, drop, stop, hit}: quiet until drop, full until stop, then one last chord on hit. key moves it up or down in semitones, soft leaves the drums out
function beat(N,{bpm=120,offset=0,drop=0,stop=1e9,hit=1e9,key=0,soft=false}){const l=new Float64Array(N),r=new Float64Array(N),B=60/bpm,D=N/R,CH=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],hz=n=>440*up(n-69+key);
 const put=(t,x,g,p=0)=>{const s=Math.round(t*R);for(let i=0;i<x.length&&s+i<N;i++)if(s+i>=0){l[s+i]+=x[i]*g*Math.min(1,1-p);r[s+i]+=x[i]*g*Math.min(1,1+p)}};
 const kick=sweep(.32,150,46,.03,.12),hat=air(.05,7000,8800,u=>(1-u)**3),clap=air(.16,1500,1200,u=>(1-u)**4),pluck=n=>modes(.7,[[hz(n),1,.16],[hz(n)*2,.35,.08],[hz(n)*3,.12,.04]]),bass=n=>{const f=hz(n);return make(B*.9,t=>(Math.sin(6.28*f*t)+.25*Math.sin(12.57*f*t))*Math.min(1,t/.005)*Math.exp(-t/.28))};
 for(let k=0,t=offset;t<Math.min(D,hit)-.01;k++,t=offset+k*B){const c=CH[(k>>2)%4],on=t>=drop-.01&&t<stop-.01;
  [0,.5].forEach((h,j)=>put(t+h*B,pluck(c[(k*2+j)%4]+12),on?.16:.13,((k+j)%3-1)*.35));
  if(on){if(!soft){put(t,kick,.62);put(t+B/2,hat,.10,.2);if(k%2)put(t,clap,.20)}put(t,bass(c[0]-24),.34)}else if(t<drop&&k%2===0)put(t,bass(c[0]-24),.22)}
 if(hit<D){[45,57,60,64,69,72].forEach((n,i)=>put(hit+i*.012,make(3,t=>(Math.sin(6.28*hz(n)*t)+.3*Math.sin(12.57*hz(n)*t))*Math.min(1,t/.004)*Math.exp(-t/1.1)),.16,(i%3-1)*.3));if(!soft)put(hit,kick,.7)}
 return[l,r]}
// the part of a sound that carries speech, 300 to 4000 Hz, to compare a voice with everything else
const speech=x=>{let y=x;for(const[f,hp]of[[300,1],[4000,0],[300,1],[4000,0]]){const w=2*Math.PI*f/R,c=Math.cos(w),a=Math.sin(w)/1.414,n=1+a,b1=hp?-(1+c):1-c,b0=Math.abs(b1)/2,z=new Float64Array(y.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<y.length;i++){const v=(b0*y[i]+b1*x1+b0*x2+2*c*y1-(1-a)*y2)/n;x2=x1;x1=y[i];y2=y1;y1=v;z[i]=v}y=z}return y};
function build(root,out,{dur,cues,music,lines}){const N=Math.round(dur*R),fl=new Float64Array(N),fr=new Float64Array(N),cache={};
 cues.forEach((c,n)=>{const k=KIT[c.k];if(!k)throw Error(`there is no sound called "${c.k}". Use one of: ${Object.keys(KIT).join(', ')}`);const id=c.k+(c.i||0),mine=own(path.join(root,'sfx'),new RegExp(`^${c.k}\\.`,'i'));
  const x=cache[id]??=mine?Float64Array.from(load(mine)):k[1](c.i||0);
  let e=0,pk=0;for(let i=0;i+240<x.length;i+=240){const v=rms(x,i,i+240);if(v>e){e=v;pk=i+120}}const g=10**(((c.db??0)+k[0])/20)/(e||1),s=Math.round(c.t*R)-pk,p=c.pan??((n%5)-2)*.08;
  for(let i=Math.max(0,-s);i<x.length&&s+i<N;i++){const v=.5*Math.tanh(x[i]*g/.5);fl[s+i]+=v*Math.min(1,1-p);fr[s+i]+=v*Math.min(1,1+p);const q=s+i+1100;if(q<N){fl[q]+=v*.10;fr[q]+=v*.07}}}); // short reflection so effects do not sound dry
 const vo=new Float64Array(N),duck=new Float64Array(N).fill(1),file=music===false?0:own(path.join(root,'music'),/^[^.]/);let ml,mr;
 if(file){const m=load(file,2);ml=new Float64Array(N);mr=new Float64Array(N);for(let i=0;i<N&&i*2+1<m.length;i++){ml[i]=m[i*2];mr[i]=m[i*2+1]}}else[ml,mr]=music===false?[new Float64Array(N),new Float64Array(N)]:beat(N,music);
 const level=(a,b,db)=>{const g=10**(db/20)/(rms(a,0,N)+1e-9);for(let i=0;i<N;i++){a[i]*=g;if(b)b[i]*=g}};if(music!==false)level(ml,mr,lines.length?-27:-19);if(lines.length)for(let i=0;i<N;i++){fl[i]*=.5;fr[i]*=.5}
 for(const v of lines){const x=load(path.join(root,v.file)),g=10**(-17/20)/(rms(x,0,x.length)||1),s=Math.round(v.t*R);for(let i=0;i<x.length&&s+i<N;i++)vo[s+i]+=x[i]*g;}
 let vs='';if(lines.length){const voice=speech(vo),bed=speech(ml.map((v,i)=>v+fl[i])),over=(a,b)=>20*Math.log10((rms(voice,a,b)+1e-9)/(rms(bed,a,b)+1e-9)),mid=a=>[...a].sort((p,q)=>p-q)[a.length>>1],all=[],cap=t=>Math.max(0,Math.min(N,Math.round(t*R)));
  // word times can be 0.06 s off, so each word is measured with that much around it. Otherwise a short word looks silent and the music vanishes for the whole line
  for(const v of lines){const w=(v.words||[[0,v.t]]).map((q,i,a)=>[q[1]-.06,Math.max(q[1]+.14,(a[i+1]?.[1]??v.end)+.06)].map(t=>cap(t))).filter(q=>q[1]>q[0]+240),r=w.map(q=>over(...q));if(!r.length)continue;
   const down=Math.min(0,mid(r)-19,Math.min(...r)-14),g=10**(down/20),a=(v.t-.18)*R,b=(v.end+.3)*R;all.push(...r.map(q=>q-down)); // turned down once per line, so it never pumps from word to word
   for(let i=Math.max(0,a|0);i<Math.min(N,b);i++)duck[i]=Math.min(duck[i],1-(1-g)*Math.min(1,(i-a)/(.18*R),(b-i)/(.3*R)))}
  vs=`${lines.length}, ${mid(all).toFixed(0)} dB above music and effects (weakest word ${Math.min(...all).toFixed(0)} dB)`}
 const L=new Float64Array(N),Rr=new Float64Array(N);for(let i=0;i<N;i++){const e=Math.min(1,(N-i)/(.5*R));L[i]=((ml[i]+fl[i])*duck[i]+vo[i])*e;Rr[i]=((mr[i]+fr[i])*duck[i]+vo[i])*e}
 const pre=path.join(out,'pre.wav'),dst=path.join(out,'sound.wav');wav(pre,L,Rr);let g=-14-meter(pre)[0],I,P;
 for(let k=0;k<4;k++){ff(['-v','error','-y','-i',pre,'-af',`volume=${g}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=0,aresample=48000`,'-c:a','pcm_s24le',dst]);[I,P]=meter(dst);if(Math.abs(I+14)<.15)break;g+=-14-I}fs.unlinkSync(pre);
 return{lufs:I,peak:P,music:file?path.basename(file):music===false?'none':'built-in beat',voice:vs}}
module.exports=build;build.KIT=KIT;
