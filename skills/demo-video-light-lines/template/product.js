// Everything the film says and every colour it uses. Start here.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#3d3bff',accent:'#ffe04a',ink:'#0a0a18',paper:'#0a0a18'}, // hex colours only
 tagline:'Your day, in order.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 glow:['#3d3bff','#8f7bff','#ffcf5a','#06060f'], // the light: main band, second band, warm band, darkness
 ask:'Want a clear day?',
 chore:{line:'Most apps say: set it up first.',label:'Choose a folder',sub:'Step 1 of 7',count:7}, // the tedious thing, tapped again and again
 sigh:'I just wanted to write it down.',
 see:'Type it. That is all.',                  // over the product window
 layers:[['Notes','No folders.'],['Tasks','No setup.'],['Dates','No fuss.']], // three sheets that lift out of the window
 // the product's screens. Better: put screenshots in assets/ and add  shot:'assets/window.png', shotPhone:'assets/phone.png'
 nav:[['list','Today'],['cal','Calendar'],['note','Notes'],['star','Starred']],
 screen:{title:'Today',button:'Add task',added:['star','Call the printer','Just added'],rows:[['mail','Reply to Sam','Before noon'],['cal','Team check-in','10:30'],['note','Send the invoice','Client work'],['users','Plan the workshop','With Ada and Lee'],['bell','Pick up the parcel','After five']]}
};
