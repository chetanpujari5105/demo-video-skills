// The product's screens. This is a placeholder app: rebuild your real screens here as HTML (sharp in 4K),
// or put screenshots in assets/ and use shot('assets/home.png',1200,780).
const shot=(src,w,h)=>`<div class="win" style="width:${w}px;height:${h}px"><img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>`;
const row=(r,top,w,s='')=>`<div class="item" style="left:0;top:${top}px;width:${w}px;${s}"><span class="bx">${ic(r[0])}</span><span>${esc(r[1])}<small>${esc(r[2])}</small></span></div>`;
// main window. .add is the button the pointer clicks, .rows holds the list
const appWindow=(w=V?860:1180,h=V?780:760)=>{const m=V?0:216;return `<div class="win" style="width:${w}px;height:${h}px">${V?'':`<div class="side">${lights}<div class="brand" style="font-size:${Math.min(21,245/PRODUCT.name.length)}px">${logo()}${esc(PRODUCT.name)}</div>${PRODUCT.nav.map((n,i)=>`<div class="nav ${i?'':'on'}">${ic(n[0])}${esc(n[1])}</div>`).join('')}</div>`}
<div class="abs" style="left:${m+32}px;right:32px;top:28px"><div class="row" style="justify-content:space-between"><div>${V?`<div class="brand" style="margin:0 0 6px">${logo()}${esc(PRODUCT.name)}</div>`:''}<div style="font-size:36px;font-weight:800;letter-spacing:-.04em">${esc(PRODUCT.screen.title)}</div></div><div class="btn add">${ic('plus')}${esc(PRODUCT.screen.button)}</div></div></div>
<div class="abs rows" style="left:${m+32}px;top:${V?166:128}px;width:${w-m-64}px;height:600px">${PRODUCT.screen.rows.slice(0,5).map((r,i)=>row(r,i*104,w-m-64)).join('')}</div></div>`};
const featureCard=(f,i)=>`<div class="card ${i%2?'k':''}"><span class="bx">${ic(f[0])}</span><h4>${esc(f[1])}</h4><p>${esc(f[2])}</p></div>`;
