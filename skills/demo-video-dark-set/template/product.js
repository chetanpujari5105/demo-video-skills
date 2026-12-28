// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#2f46ff',accent:'#ffcf3f',ink:'#10132b',paper:'#eef0ff'}, // hex colours only
 colors:{brand:'#c8ff2e',accent:'#ff3b30',ink:'#0b0b0c',paper:'#f4f4ee'}, // brand is the one bright colour in the dark. accent is the pen
 tagline:'Open it. Write it down.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 job:['call','the','printer'],                 // the note on the stand, two to four short words
 pile:['tickets','rent','call Lee','milk','Friday?','invoice','dentist','that idea'], // what is on the other notes
 // the product's screens. Better: put screenshots in assets/ and add  shotPhone:'assets/phone.png'
 screen:{title:'Today',button:'Add task',added:['star','Call the printer','Just added'],rows:[['mail','Reply to Sam','Before noon'],['cal','Team check-in','10:30'],['note','Send the invoice','Client work'],['users','Plan the workshop','With Ada and Lee'],['bell','Pick up the parcel','After five']]}
};
