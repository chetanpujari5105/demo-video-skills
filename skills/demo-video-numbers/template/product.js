// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2f46ff',accent:'#ffcf3f',ink:'#10132b',paper:'#eef0ff'}, // hex colours only
 colors:{brand:'#ff4d8d',accent:'#fff04d',ink:'#1a1030',paper:'#ffe9f1'}, // hex colours only. accent marks the one that matters
 count:'100',                                  // the big number, made of the notes themselves
 one:'1',                                      // the number they become at the end
 tagline:'The one you were looking for.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 find:'paint',                                 // the word that gets typed
 hit:['Paint for the hall','Moss 04, two tins'], // the note it finds
 notes:['tickets','rent','call Lee','milk','Friday?','invoice','dentist','that idea','wifi code','size 43','passport','recipe'], // on all the others
};
