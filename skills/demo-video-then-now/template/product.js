// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2f46ff',accent:'#ffcf3f',ink:'#10132b',paper:'#eef0ff'}, // hex colours only
 colors:{brand:'#3d4bff',accent:'#ff6a3d',ink:'#171a33',paper:'#eef1ff'}, // brand is the new world, accent the button in it
 old:{wall:'#d9ccb0',box:'#e6dcc3',desk:'#a98a62',glass:'#1f3a34',glow:'#8cf0b0'}, // the old world, dusty on purpose
 tagline:'One button. That is the week.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 screen_old:['WEEK 32','PLEASE WAIT'],         // on the old screen
 dialogs:[['Open file','planner_v7_final'],['Sync','Failed. Try again?'],['Sign in','Your session has ended']], // three pop-ups for the three short sentences of line 2
 button:'Plan it',                             // on the one button
 cards:[['list','Lists','3 for today'],['note','Notes','All in one place'],['cal','Dates','Next: 10:30']], // what comes out of it, in the order of line 5
};
