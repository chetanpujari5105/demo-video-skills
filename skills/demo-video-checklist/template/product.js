// Everything the film says and every colour it uses. Start here.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#4b2df5',accent:'#ffd84d',ink:'#14102e',paper:'#f4f1ff'}, // hex colours only
 tagline:'Your day, in order.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 title:'Three things today.',                  // the day, in a few words
 chores:[['Answer Sam','since Monday'],['Find that note','which app?'],['Move the check-in','to when?']], // exactly three, in your customer's words, each with a small aside
 jobs:[                                        // one per chore: the colour of its band, status while working, status when done, and what the card shows
  {color:'#ff7a45',doing:'Answering…',done:'Answered.',from:'Sam',text:'Are we still on for Friday?',reply:'Yes! See you at ten.'},
  {color:'#2f8dff',doing:'Looking…',done:'Found it.',query:'paint colour',hits:['Paint for the hall','Colour of the door: moss 04','Paint shop hours'],pick:1},
  {color:'#f0388f',doing:'Moving it…',done:'Moved.',event:'Team check-in',days:['Mon','Tue','Wed','Thu','Fri'],to:3}],
 finish:'All done.',
};
