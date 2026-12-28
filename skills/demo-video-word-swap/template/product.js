// Everything the film says and every colour it uses. Start here.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2430ff',accent:'#ffe14a',ink:'#0c0f33',paper:'#f3f4ff'}, // hex colours only
 tagline:'Your day, in order.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 open:['I write a list.','Then I just','lose it'], // the problem: a plain line, then a line that ends in the word that goes in the pill
 loop:['Look.','Look again.','Start over.'],   // the tiring part: two or three short orders, each pushes the last one out
 steps:['Type.','Tap.','Done.'],               // how it works now. Three words; the last one fills the screen
 both:'On every screen.',
 // the product's screens. Better: put screenshots in assets/ and add  shot:'assets/window.png', shotPhone:'assets/phone.png'
 nav:[['list','Today'],['cal','Calendar'],['note','Notes'],['star','Starred']],
 screen:{title:'Today',button:'Add task',added:['star','Call the printer','Just added'],rows:[['mail','Reply to Sam','Before noon'],['cal','Team check-in','10:30'],['note','Send the invoice','Client work'],['users','Plan the workshop','With Ada and Lee'],['bell','Pick up the parcel','After five']]}
};
