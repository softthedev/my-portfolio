// ============================================================
// js/data.js
// EDIT THIS FILE. Your name, initials, contact details and
// social links come from here. They fill the page when it opens.
//
// The text of the cards (services, projects, prices, questions)
// lives in index.html. Colours and fonts live in css/style.css.
// ============================================================

// An object is a box with named values. profile.name is one value.
// (Objects: Bro Code video #38.)
const profile = {
  // TODO: change these to your real details.
  name: 'Your Name',
  initials: 'YN',
  role: 'Web Developer & Designer',
  location: 'Lagos, Nigeria',
  timeZone: 'Africa/Lagos', // the city clock in the footer uses this
  email: 'hello@example.com',
  whatsapp: '2348000000000', // country code + number, no plus sign, no spaces
  whatsappText: 'Hello, I saw your portfolio and I would like to talk about a project.',
  intro:
    'I design and build websites, online stores and web apps that are fast, clear and easy to use.',
  availability: 'Open for projects',

  // One small object per social link. main.js adds these links
  // to the About section and the footer.
  // (Arrays: #25. Arrays of objects: #48.)
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'X', href: 'https://x.com/' },
  ],
};
