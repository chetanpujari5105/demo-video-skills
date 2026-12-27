// Names, colours and screens. The words people hear and read are in script.txt.
window.PRODUCT={
 name:'Yourapp',
 url:'yourapp.com',
 logo:'assets/logo.svg',                       // square SVG or PNG with a transparent background, 1024 px or larger
 // logoOnDark:'assets/logo-light.svg',        // add this if the logo is hard to see on a dark background
 colors:{brand:'#1f3bff',accent:'#ffd84d',ink:'#0d1033',paper:'#0a0a1c'}, // accent has to stand out on both brand and ink
 glow:['#2a1cff','#8a2be8','#ff4a4a'],         // the two lights in the dark scenes, then the warm one
 mess:[['note','Meeting notes','Edited 3 weeks ago'],['chat','Sam','Did you see my message?'],['mail','14 unread','Re: Re: Friday'],['cal','Clash at 10:30','Two meetings'],['list','To do (old)','23 items'],['bell','Reminder','Overdue since Monday']], // the problem, as little windows
 features:[['users','Shared','Everyone sees the same list'],['check','Kept','Every task has a home']], // one card for script line 6, one for line 7
 note:'Free to try  ·  Mac, Windows, web',     // only what is true today
 nav:[['list','Today'],['cal','Calendar'],['note','Notes'],['star','Starred']],
 screen:{title:'Today',button:'Add task',added:['star','Call the printer','Just added'],rows:[['mail','Reply to Sam','Before noon'],['cal','Team check-in','10:30'],['note','Send the invoice','Client work'],['users','Plan the workshop','With Ada and Lee'],['bell','Pick up the parcel','After five']]}
};
