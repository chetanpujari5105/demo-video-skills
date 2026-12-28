// Everything the film shows and every colour it uses. The spoken words are in script.txt. Start with these two files.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#7cffb2',accent:'#ffd166',ink:'#0b0d10',paper:'#e9f1ec'}, // brand and accent must read well on ink, which is the background
 tagline:'Note to self, sorted.',
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 wall:['call the printer','buy milk','reply to Sam','send the invoice','book the dentist','fix the login bug','water the plants','pay the rent','ask Lee about Friday','renew the passport','back up the laptop','find that receipt'], // things your customer writes down, all lower case
 places:['notes.txt','sticky note','email to self','todo-v2.md','chat','whiteboard','back of a receipt','calendar'], // where they end up now
 once:'call the printer',tag:'today',          // the one line that is typed properly, and its tag
 none:['folders','setup'],                     // two things line 7 says are not needed
};
