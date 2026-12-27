// Start here. Every style reads this file. "Nookbox" is a made-up sample product.
window.BRAND = {
  name: 'Nookbox',
  logo: '/logo.svg',              // SVG or PNG with a transparent background
  line: 'Client files, approved in one place.',
  who: 'For studios and freelancers.', // say who it is for in the first seconds
  url: 'nookbox.example',
  small: 'Web, Mac and Windows',
  note: 'App screens are illustrations.', // keep this if your screens are drawn, not recorded

  // the problem, in your customers' words. Keep exactly six notes, two or three words each
  problem: { title: 'Which one is final?', short: 'final_v7', notes: ['final_v7', 'final_v7 REAL', 'see my email?', 'wrong file!', 'resend please', 'who said yes?'] },

  // the moment it helps: a message and its answer, then one click
  message: { from: 'Mira', about: 'Note on Poster.png', text: 'Love it. Is this the final one?', reply: 'Yes! Approved.' },
  action: { button: 'Approve', done: 'Approved' },

  // three things it does: verb first, short. Keep exactly three
  features: [
    { icon: 'folder', title: 'Drop your files in.', word: 'Files' },
    { icon: 'msg', title: 'Get notes on the page.', word: 'Notes' },
    { icon: 'check', title: 'Get a clear yes.', word: 'Approved' },
  ],
  manifesto: ['Chasing files', 'is', 'over'], // brand-film: the line people remember, in exactly three pieces

  colors: { ink: '#15132b', main: '#3b4bff', pop: '#ffd91a', soft: '#dfe2ff', paper: '#f5f4fb', dark: '#0b0a16' },
  // glass and light: from the darkest shade to the brightest
  ramp: ['#04040f', '#161a72', '#3b4bff', '#c04bff', '#ff6a7a', '#ffd91a', '#fff6cf'],
};
