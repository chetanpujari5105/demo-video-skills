// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2f46ff',accent:'#ffcf3f',ink:'#10132b',paper:'#eef0ff'}, // hex colours only
 grounds:['#ffcf3f','#ff7f50','#b9a7ff','#0fb58c'], // one flat colour per picture in the first half
 tagline:'The other half of your day.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 pairs:['bike','glasses','headphones'],        // the pictures for lines 2, 3 and 4. Drawn ones: bike glasses headphones cassette cherries scooter
 // pictures:[{src:'assets/bike.jpg',a:[412,900],b:[1310,896]}], // your own photos instead: a and b are the pixel centres of the two round things, and the film lines them up
 // the product's screens. Better: put screenshots in assets/ and add  shot:'assets/window.png', shotPhone:'assets/phone.png'
 nav:[['list','Today'],['cal','Calendar'],['note','Notes'],['star','Starred']],
 screen:{title:'Today',button:'Add task',added:['star','Call the printer','Just added'],rows:[['mail','Reply to Sam','Before noon'],['cal','Team check-in','10:30'],['note','Send the invoice','Client work'],['users','Plan the workshop','With Ada and Lee'],['bell','Pick up the parcel','After five']]}
};
