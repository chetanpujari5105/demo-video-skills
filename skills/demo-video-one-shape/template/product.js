// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2f46ff',accent:'#ffcf3f',ink:'#10132b',paper:'#eef0ff'}, // hex colours only
 colors:{brand:'#ff5b2e',accent:'#ffd23f',ink:'#1b1230',paper:'#fff3e8'}, // hex colours only
 grounds:['#fff3e8','#cfe3ff','#ffe08a','#ffc2d1','#e4dcff','#d5f5e3'], // the background of lines 1 to 6, soft colours
 blocks:['#ff5b2e','#2f6bff','#ffb300','#f03a72','#ffffff','#19b26b'],  // the block itself in lines 1 to 6
 tagline:'One thing to open.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 day:['Monday','9 things to do'],              // on the first block
 message:['Sam','Are we still on for Friday?'],
 list:['Milk','Tickets','Paint for the hall','Batteries'], // four short ones
 reminder:['Pick up the parcel','20 minutes ago'],
 button:['Mark as done','Done'],               // before and after the tap
};
