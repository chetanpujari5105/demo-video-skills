// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2f46ff',accent:'#ffcf3f',ink:'#10132b',paper:'#eef0ff'}, // hex colours only
 colors:{brand:'#4a38ff',accent:'#ff5a36',ink:'#14131c',paper:'#e9e8f1'}, // paper is the gallery wall, accent the scanning light
 tagline:'Open it once.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 list:['call the printer','buy milk','reply to Sam','book the dentist','send the invoice','call the printer','find that receipt'], // on the clipboard
 marks:[['Written','three weeks ago'],['Done','two of seven'],['Seen again','never']], // three labels pointing at it
 counts:[['12','apps'],['40','tabs'],['1','human']], // the three exhibits of line 2, in the order they are said
};
