#!/usr/bin/env node
// studio.cjs : turns film.js into a video. Run `node studio.cjs` for the commands.
const fs=require('fs'),path=require('path'),http=require('http'),os=require('os'),crypto=require('crypto'),{spawn,spawnSync}=require('child_process'),{once}=require('events');
const root=__dirname,out=path.join(root,'out'),[cmd,...rest]=process.argv.slice(2),flag=(n,d)=>{const i=rest.indexOf('--'+n);if(i<0)return d;const v=rest[i+1];return v&&!v.startsWith('--')?v:true};
const FORMAT=flag('format','wide'),SIZE={wide:[1920,1080],reel:[1080,1920]}[FORMAT];
const EXAMPLE=['Yourapp','yourapp.com','Too many lists','Just tap once','Opens in a blink','Everyone sees the same list','Only you hold the key','Every task has a home','All sorted.','Your day, in order','Free to try  ·  Mac, Windows, web','Call the printer','Reply to Sam','Team check-in','Send the invoice','Plan the workshop','Pick up the parcel','Edited 3 weeks ago','Did you see my message?','Re: Re: Friday','Clash at 10:30','To do (old)','Overdue since Monday',...(fs.existsSync(path.join(root,'example.txt'))?fs.readFileSync(path.join(root,'example.txt'),'utf8').split('\n').filter(Boolean):[])];
const HELP=`node studio.cjs check                     catch doubled motion, cut-off text, leftover placeholders
node studio.cjs stills 0.5,2,4 [--scale 2]  look at single moments (out/sheet.jpg)
node studio.cjs sheet [seconds between]     look at the whole film (out/sheet.jpg)
node studio.cjs sound                       build only the soundtrack (out/sound.wav)
node studio.cjs draft                       quick 1080p, 30 fps, no motion blur
node studio.cjs final [--4k] [--fps 60]     the finished film with motion blur
Add --format reel for vertical 1080x1920.`;
if(!cmd||!SIZE){console.log(HELP);process.exit(cmd?1:0)}
const die=m=>{console.error('\n'+m);process.exit(1)};
let pp,sharp;try{pp=require('puppeteer-core');sharp=require('sharp')}catch{die('Run `npm install` in this folder first.')}
if(spawnSync('ffmpeg',['-version']).status!==0)die('ffmpeg is missing. Mac: brew install ffmpeg. Windows: winget install ffmpeg. Linux: use your package manager.');
const chrome=[process.env.CHROME_PATH,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Brave Browser.app/Contents/MacOS/Brave Browser','C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(p=>p&&fs.existsSync(p));
if(!chrome)die('Google Chrome was not found. Install it, or set CHROME_PATH to your Chrome or Chromium program.');
fs.mkdirSync(out,{recursive:true});
const TY={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ttf':'font/ttf','.woff2':'font/woff2'};
const serve=async()=>{const s=http.createServer((q,r)=>{let f;try{f=path.normalize(path.join(root,decodeURIComponent(q.url.split('?')[0])))}catch{f=''}if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TY[path.extname(f).toLowerCase()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');await once(s,'listening');return s};
let srv;
const open=async(scale=1,fps=60)=>{const b=await pp.launch({executablePath:chrome,headless:true,protocolTimeout:180000,args:['--enable-gpu','--hide-scrollbars','--force-color-profile=srgb','--allow-file-access-from-files',...(process.platform==='darwin'?['--use-angle=metal']:['--enable-unsafe-swiftshader'])]});const p=await b.newPage();p.problems=[];p.on('pageerror',e=>p.problems.push(e.message));p.on('requestfailed',r=>p.problems.push('could not load '+r.url()));p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))p.problems.push('missing file: '+decodeURIComponent(new URL(r.url()).pathname))});
 await p.setViewport({width:SIZE[0],height:SIZE[1],deviceScaleFactor:scale});await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?format=${FORMAT}&scale=${scale}&fps=${fps}`);
 await p.waitForFunction('window.READY||window.FAILED',{timeout:60000}).catch(()=>{throw Error('The film did not load. '+p.problems.join('; '))});const f=await p.evaluate('window.FAILED');if(f){await b.close();throw Error('film.js has an error: '+f)}if(FORMAT==='reel'&&await p.evaluate('!!FILM.wide')){await b.close();throw Error('This style is wide only. For vertical, use Launch, Story or Glass.')}return[b,p]};
const shot=async(p,t,q=94)=>{await p.evaluate(t=>draw(t),t);return Buffer.from(await p.screenshot({type:'jpeg',quality:q,optimizeForSpeed:true}))};
const pool=async(n,items,fn)=>{const q=[...items];await Promise.all([...Array(Math.min(n,q.length))].map(async()=>{while(q.length)await fn(q.shift())}))};
const run=(c,a)=>{const r=spawnSync(c,a,{encoding:'utf8',maxBuffer:1<<28});if(r.status!==0)throw Error(c+' failed: '+r.stderr.slice(-600));return r};
const workers=+flag('workers',Math.max(1,Math.min(3,Math.floor(os.cpus().length/3))));

async function sheet(times,scale=1){
 const shots=[];await pool(3,[0,1,2].map(k=>times.filter((_,i)=>i%3===k)).filter(a=>a.length),async ts=>{const[b,p]=await open(scale);try{for(const t of ts){const j=await shot(p,t);fs.writeFileSync(path.join(out,`still-${FORMAT}-${t.toFixed(2)}.jpg`),j);shots.push([t,j])}}finally{await b.close()}});
 shots.sort((a,b)=>a[0]-b[0]);const tw=FORMAT==='reel'?230:470,th=Math.round(tw*SIZE[1]/SIZE[0]),c=FORMAT==='reel'?8:4,comp=[];
 for(const[i,[t,j]]of shots.entries()){const x=i%c*(tw+6),y=Math.floor(i/c)*(th+30);comp.push({input:await sharp(j).resize(tw,th).toBuffer(),left:x,top:y+24},{input:Buffer.from(`<svg width="${tw}" height="24"><text x="4" y="18" font-family="Arial" font-size="16" fill="#fff">${t.toFixed(2)} s</text></svg>`),left:x,top:y})}
 await sharp({create:{width:c*(tw+6),height:Math.ceil(shots.length/c)*(th+30),channels:3,background:'#222'}}).composite(comp).jpeg({quality:88}).toFile(path.join(out,'sheet.jpg'));console.log('out/sheet.jpg  ('+shots.length+' moments)')}

async function check(){
 const[b,p]=await open();let bad=0;const say=(ok,m,l=[])=>{if(!ok)bad++;console.log((ok?'ok    ':'FIX   ')+m);l.slice(0,24).forEach(x=>console.log('        '+x))};
 try{
 // two animations moving one property at once: which one wins depends on the order frames are drawn, so blur shows the object twice
 const ov=await p.evaluate(()=>{const M=new Map,R=[],skip=new Set(['duration','ease','stagger','delay','immediateRender','startAt','transformOrigin','parent','data','id','overwrite','runBackwards','onComplete','yoyo','repeat','repeatDelay','keyframes','lazy','isStart']),same={autoAlpha:['opacity'],scale:['scaleX','scaleY'],rotate:['rotation'],rotateX:['rotationX'],rotateY:['rotationY'],translateX:['x'],translateY:['y']},name=g=>g.nodeType?`"${(g.textContent||'').trim().slice(0,24)||(g.getAttribute('class')||g.tagName)}"`:(Object.entries(STATE).find(e=>e[1]===g)||['state'])[0];
  const visit=(a,off,sp)=>{const s=off+a.startTime()/sp;if(a.getChildren)return a.getChildren(false,true,true).forEach(c=>visit(c,s,sp*a.timeScale()));if(a.timeline)return a.timeline.getChildren(false,true,true).forEach(c=>visit(c,s,sp*a.timeScale())); // a staggered tween keeps one small tween per object inside
   const e=s+a.totalDuration()/a.timeScale()/sp;if(e-s<.001)return;for(const g of a.targets())for(const k0 in a.vars){if(skip.has(k0))continue;for(const k of same[k0]||[k0]){const m=M.get(g)||M.set(g,{}).get(g);(m[k]=m[k]||[]).push([s,e])}}};tl.getChildren(false,true,true).forEach(a=>visit(a,0,1));
  for(const[g,m]of M)for(const k in m){m[k].sort((a,b)=>a[0]-b[0]);for(let i=1;i<m[k].length;i++)for(let j=0;j<i;j++)if(m[k][i][0]<m[k][j][1]-.002)R.push(`${m[k][i][0].toFixed(2)} s  ${k} of ${name(g)}: ${m[k][j].map(v=>v.toFixed(2)).join('-')} overlaps ${m[k][i].map(v=>v.toFixed(2)).join('-')}`)}return R});
 say(!ov.length,'no two animations fight over one property',ov);
 // every moment has to look the same whether it is reached from before or from after
 const dir=await p.evaluate(()=>{const El=[...document.querySelectorAll('#stage *')],R=[],see=()=>El.map(e=>{const c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity<.01)return'';const r=e.getBoundingClientRect();return[r.x,r.y,r.width,r.height,+c.opacity*50].map(v=>Math.round(v)).join()+c.color});for(let t=.1;t<FILM.dur;t+=.25){draw(Math.max(0,t-.05));draw(t);const a=see();draw(t+.05);draw(t);const b=see();const i=a.findIndex((v,i)=>v!==b[i]);if(i>=0)R.push(`${t.toFixed(2)} s  "${(El[i].textContent||'').trim().slice(0,24)||El[i].getAttribute('class')}"`)}return R});
 // the same for what is painted on a canvas, which only the picture itself can show
 const small=async()=>sharp(await p.screenshot({type:'jpeg',quality:90,optimizeForSpeed:true})).resize(320).greyscale().raw().toBuffer(),dur=await p.evaluate('FILM.dur');
 for(let i=0;i<14;i++){const t=(i+.5)*dur/14,a=(await p.evaluate(t=>{draw(Math.max(0,t-.4));draw(t)},t),await small()),b=(await p.evaluate(t=>{draw(t+.4);draw(t)},t),await small());let d=0;for(let k=0;k<a.length;k++)d=Math.max(d,Math.abs(a[k]-b[k]));if(d>48)dir.push(`${t.toFixed(2)} s  the picture depends on what was drawn before it`)}
 say(!dir.length,'every frame looks the same however it is reached',dir);
 // text marked with class "say" must be fully on screen while it is readable
 const cut=await p.evaluate(()=>{const R=new Map,[w,h]=[innerWidth,innerHeight];for(let t=0;t<FILM.dur;t+=.2){draw(t);for(const[k,l,u,r,b]of window.TEXT||[])if((l<w*.02||r>w*.98||u<h*.02||b>h*.98)&&!R.has(k))R.set(k,`${t.toFixed(1)} s  "${k}" touches the edge`);for(const e of document.querySelectorAll('.say')){let o=1,n=e;while(n&&n.id!=='stage'){const c=getComputedStyle(n);if(c.visibility==='hidden')o=0;o*=+c.opacity;n=n.parentElement}const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();if(o>.95&&r.width&&(r.left<w*.02||r.right>w*.98||r.top<h*.02||r.bottom>h*.98)){const k=e.textContent.trim();if(!R.has(k))R.set(k,`${t.toFixed(1)} s  "${k}" touches the edge`)}}}return[...R.values()]});
 say(!cut.length,'all headline text stays inside the frame',cut);
 // the example's name, claims and list must not end up in somebody's real film
 const left=await p.evaluate(ex=>{const R=[],go=(v,k)=>typeof v==='string'?ex.some(e=>v.includes(e))&&R.push(`${k}: ${v}`):v&&typeof v==='object'&&Object.entries(v).forEach(([i,x])=>go(x,k?k+'.'+i:i));go(PRODUCT,'');(window.VOICE||[]).forEach((v,i)=>v.text.includes('Yourapp')&&R.push(`script line ${i+1}: ${v.text}`));return R},EXAMPLE);
 say(!left.length,'the words are about the real product (replace the example text, or delete what you do not use)',left);
 const kit=Object.keys(require('./sound.cjs').KIT),sil=(await p.evaluate(()=>CUES)).filter(c=>!kit.includes(c.k)).map(c=>`${c.t} s  "${c.k}"`);say(!sil.length,'every sound cue has a sound',sil);
 if(fs.existsSync(path.join(root,'script.txt'))){const a=fs.readFileSync(path.join(root,'script.txt'),'utf8').split('\n').map(l=>l.replace(/\[[\d.]+\]\s*$/,'').trim()).filter(Boolean),b=await p.evaluate(()=>(window.VOICE||[]).map(v=>v.text)),d=[...Array(Math.max(a.length,b.length)).keys()].filter(i=>a[i]!==b[i]).map(i=>`line ${i+1}: script "${a[i]??''}", voice "${b[i]??''}"`);say(!d.length,'the voice says what script.txt says (if not, run voice.py again)',d)}
 say(!p.problems.length,'no errors or missing files',[...new Set(p.problems)]);
 }finally{await b.close()}
 return bad}

async function sound(){const[b,p]=await open();let f;try{f=await p.evaluate(()=>({dur:FILM.dur,cues:CUES,music:FILM.music||{},lines:window.VOICE||[]}))}finally{await b.close()}const r=require('./sound.cjs')(root,out,f);console.log(`soundtrack: ${r.lufs} LUFS, peak ${r.peak} dB, ${f.cues.length} effects, music: ${r.music}${f.lines.length?`, voice lines: ${r.voice}`:''}`);return f.dur}

async function video({fps,scale,blur,crf,name}){
 const dur=await sound(),N=Math.round(dur*fps),[w,h]=SIZE.map(v=>v*scale),key=crypto.createHash('sha1');
 // parts are only reused when nothing in the film changed
 const walk=d=>fs.readdirSync(d,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1).forEach(e=>{if(['node_modules','out','package-lock.json','voice-model'].includes(e.name)||e.name.startsWith('.'))return;const f=path.join(d,e.name);e.isDirectory()?walk(f):key.update(e.name).update(fs.readFileSync(f))});walk(root);
 const dir=path.join(out,'parts-'+key.update([FORMAT,fps,scale,blur,crf].join()).digest('hex').slice(0,10));fs.mkdirSync(dir,{recursive:true});
 const raw=j=>sharp(j).removeAlpha().raw().toBuffer();
 const parts=[...Array(Math.ceil(N/fps)).keys()],t0=Date.now();let done=0;
 await pool(workers,parts,async i=>{const f=path.join(dir,i+'.mp4');if(!fs.existsSync(f)){for(let k=1;;k++)try{await part(i,f);break}catch(e){if(k===3)throw e;console.log(`part ${i} failed (${e.message.slice(0,90)}), trying again`)}}
  done++;const el=(Date.now()-t0)/1000;console.log(`${done}/${parts.length} seconds rendered, ${Math.round(el)} s so far`)});
 async function part(i,f){const[b,p]=await open(scale,fps),tmp=f.replace('.mp4','.tmp.mp4'),ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',`${w}x${h}`,'-framerate',String(fps),'-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf',String(crf),'-aq-mode','3','-bf','0','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],{stdio:['pipe','inherit','inherit']});ff.stdin.on('error',()=>{});const end=once(ff,'close');
  try{for(let n=i*fps;n<Math.min(N,(i+1)*fps);n++){const buf=await frame(p,n);if(!ff.stdin.write(buf))await Promise.race([once(ff.stdin,'drain'),end])}ff.stdin.end();const[c]=await end;if(c!==0)throw Error('ffmpeg stopped');if(p.problems.length)throw Error(p.problems[0]);fs.renameSync(tmp,f)}finally{ff.stdin.destroy();await b.close()}}
 async function frame(p,n){const T=n/fps;if(!blur)return raw(await shot(p,T,96));
  // 180 degree shutter. Take enough exposures that the fastest object moves under 5 pixels between them, otherwise blur turns into separate copies
  const mv=await p.evaluate((t,h)=>{const get=t=>{draw(t);const M=new Map;for(const e of document.querySelectorAll('#stage *:not(svg *)')){const r=e.getBoundingClientRect();if(r.width&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight&&e.checkVisibility({visibilityProperty:true,opacityProperty:true}))M.set(e,r)}return M},A=get(Math.max(0,t-h)),B=get(t+h);let d=0;for(const[e,q]of A){const r=B.get(e);if(r)d=Math.max(d,Math.hypot(r.x-q.x,r.y-q.y),Math.hypot(r.right-q.right,r.bottom-q.bottom))}return Math.max(d,(window.speed?window.speed(t,h):0))},T,1/(4*fps));
  const k=Math.min(32,Math.max(5,Math.ceil(mv*scale/5))),at=s=>Math.max(0,T+(s-(k-1)/2)/(2*fps*k)),a=await shot(p,at(0),92),z=await shot(p,at(k-1),92);if(!Buffer.compare(a,z))return raw(await shot(p,T,97));
  const acc=new Uint16Array(w*h*3),add=async j=>{const r=await raw(j);for(let i=0;i<acc.length;i++)acc[i]+=r[i]};await add(a);await add(z);for(let s=1;s<k-1;s++)await add(await shot(p,at(s),92));const o=Buffer.allocUnsafe(acc.length);for(let i=0;i<acc.length;i++)o[i]=(acc[i]+(k>>1))/k;return o}
 fs.writeFileSync(path.join(dir,'list.txt'),parts.map(i=>`file '${i}.mp4'`).join('\n'));const file=path.join(out,name);
 run('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',path.join(dir,'list.txt'),'-i',path.join(out,'sound.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','320k','-t',String(dur),'-movflags','+faststart',file]);
 // the finished file has to be what was asked for, and play to the end
 const q=JSON.parse(run('ffprobe',['-v','error','-count_packets','-show_entries','stream=codec_type,width,height,nb_read_packets','-of','json',file]).stdout).streams,v=q.find(s=>s.codec_type==='video'),e=run('ffmpeg',['-v','error','-i',file,'-f','null','-']).stderr;
 if(v.width!==w||v.height!==h||+v.nb_read_packets!==N||!q.some(s=>s.codec_type==='audio')||e.trim())throw Error(`the finished file is wrong: ${v.width}x${v.height}, ${v.nb_read_packets} of ${N} frames. ${e.slice(0,200)}`);
 for(const d of fs.readdirSync(out))if(d.startsWith('parts-')&&d!==path.basename(dir)&&fs.statSync(path.join(out,d)).mtimeMs<Date.now()-864e5)fs.rmSync(path.join(out,d),{recursive:true});
 console.log(`\nDone: ${file}\n${w}x${h}, ${fps} fps, ${(+dur).toFixed(1)} s, ${(fs.statSync(file).size/1e6).toFixed(0)} MB, plays to the end without errors`)}

(async()=>{srv=await serve();try{
 if(cmd==='stills')await sheet(String(rest[0]).split(',').map(Number),+flag('scale',1));
 else if(cmd==='sheet'){const[b,p]=await open(),d=await p.evaluate('FILM.dur');await b.close();const s=+rest[0]||.5;await sheet([...Array(Math.floor(d/s)).keys()].map(i=>i*s+s/2))}
 else if(cmd==='check'){const n=await check();console.log(n?`\n${n} thing${n>1?'s':''} to fix before the final render`:'\nReady to render');process.exitCode=n?1:0}
 else if(cmd==='sound')await sound();
 else if(cmd==='draft')await video({fps:30,scale:1,blur:false,crf:20,name:`draft-${FORMAT}.mp4`});
 else if(cmd==='final'){const n=await check();if(n)throw Error('Fix the points above first. The checks run before every final render.');const k=flag('4k',false)?2:1;await video({fps:+flag('fps',60),scale:k,blur:true,crf:17,name:`film-${FORMAT}${k>1?'-4k':''}.mp4`})}
 else{console.log(HELP);process.exitCode=1}
}catch(e){console.error('\n'+e.message);process.exitCode=1}finally{process.exit()}})(); // everything is written by now; leftover browser connections can otherwise keep the program open
