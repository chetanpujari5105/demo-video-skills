// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#5b3bff',accent:'#ffffff',ink:'#0d0a1c',paper:'#f6f3ff'}, // hex colours only
 glow:['#5b3bff','#ff4fa0','#ffb45c','#0d0a1c'], // the moving light, from its edge to its hottest point, then the ground
 tagline:'Just a clear day.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 things:['reply to Sam','milk','that idea','dentist','rent','the invoice','Friday?','call mum','tickets'], // what is in your customer's head
 write:'Call the dentist',                     // what gets typed into the box
 kinds:[['list','Tasks','3 today'],['note','Notes','All kept'],['cal','Dates','Next: 10:30']], // three, in the order of line 4
};
