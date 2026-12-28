// fonts and the logo must be ready before film.js measures anything
(async()=>{const s=document.createElement('script');addEventListener('error',e=>{if(!window.READY)window.FAILED=e.message||'could not load '+(e.target.src||'a file')},true);
 await Promise.all([...document.fonts].map(f=>f.load()));const i=new Image();i.src=PRODUCT.logo;try{await i.decode()}catch{window.FAILED='the logo file does not open: '+PRODUCT.logo;return}
 window.LOGO=i;if(window.before)await before();s.src='film.js';s.onload=async()=>{if(!window.FILM)return window.FAILED??='film.js did not finish';await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));draw(0);window.READY=1};document.body.append(s)})().catch(e=>window.FAILED=String(e));
