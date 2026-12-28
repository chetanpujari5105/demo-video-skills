// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2f46ff',accent:'#ffcf3f',ink:'#10132b',paper:'#eef0ff'}, // hex colours only
 colors:{brand:'#ff5a3c',accent:'#ffd23f',ink:'#1c2340',paper:'#fff6e8'}, // hex colours only. brand is the car
 land:{sky:'#a9dcff',sun:'#fff0c9',grass:'#8fd06a',road:'#4b5068',tree:'#3f9d5b'}, // the toy landscape
 tagline:'Your day, in order.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 lists:['to do','to do (new)','to do (final)','urgent','later','URGENT 2'], // written on the boards that block the road
 stops:[['mail','Reply to Sam','9:00'],['cal','Team check-in','10:30'],['bell','Pick up the parcel','17:15']], // three signs: icon, task, time
};
