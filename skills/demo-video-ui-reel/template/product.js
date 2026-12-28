// Everything the film says and every colour it uses. Start here.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#4a35ff',accent:'#c9ff3d',ink:'#0d0c1a',paper:'#ebe9f5'}, // hex colours only
 tagline:'Your day, in order.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 search:['where is the','note','list','date'],    // a question, and the words that take turns at the end
 no:['No folders','No setup','No noise'],       // three switches
 slider:['Reminders a day',12,3],              // a label, and the number it slides from and to
 ask:{from:'Maya',text:'Can you bring the tickets?',reply:'Already on my list.'},
 date:['June',18,'Dentist'],                   // a month, the day that gets picked, what is on it
 menu:['Today','Starred','Calendar','Notes','Reminders'], // five entries
 menuPick:2,                                   // counted from 0
 dock:[['note','Notes'],['list','Tasks'],['cal','Calendar'],['chat','Messages'],['bell','Reminders']], // five: icon and label
 button:['Add to today','Added'],              // before and after
};
