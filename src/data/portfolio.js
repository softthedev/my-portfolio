// ============================================================
// EDIT THIS FILE. All text, links and numbers on the site
// come from here. Replace the sample content with your own.
// ============================================================

export const profile = {
  name: 'Your Name',
  initials: 'YN',
  role: 'Web Developer & Designer',
  location: 'Lagos, Nigeria',
  timeZone: 'Africa/Lagos',
  email: 'hello@example.com',
  whatsapp: '2348000000000', // country code + number, no plus sign
  whatsappText: 'Hello, I saw your portfolio and I would like to talk about a project.',
  intro:
    'I design and build websites, online stores and web apps that are fast, clear and easy to use.',
  availability: 'Open for projects',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'X', href: 'https://x.com/' },
  ],
};

export const stats = [
  { value: '30+', label: 'projects delivered' },
  { value: '4', label: 'years of experience' },
  { value: '100%', label: 'client satisfaction' },
];

export const skills = [
  'React',
  'JavaScript',
  'Node.js',
  'UI Design',
  'Responsive Layouts',
  'Web Performance',
  'E-commerce',
  'API Integration',
  'SEO Basics',
  'Website Care',
];

export const services = [
  {
    no: '01',
    title: 'Landing Page',
    desc: 'One focused page for your next campaign, product or launch, built to turn visitors into enquiries.',
    points: ['Responsive page design', 'Clear enquiry journey', 'Contact or lead capture', 'Search engine basics'],
  },
  {
    no: '02',
    title: 'Business Website',
    desc: 'A complete website that shows what you do and helps customers trust you and reach out.',
    points: ['Multi-page structure', 'Service or product pages', 'Enquiry forms', 'Analytics setup'],
  },
  {
    no: '03',
    title: 'Online Store',
    desc: 'A store that makes it easy to browse products, pay online and get orders managed.',
    points: ['Product catalogue', 'Cart and checkout', 'Payment integration', 'Order notifications'],
  },
  {
    no: '04',
    title: 'Web Application',
    desc: 'Custom tools and dashboards that replace manual work and bring your team into one place.',
    points: ['User accounts', 'Dashboards and reports', 'Custom workflows', 'Third-party integrations'],
  },
  {
    no: '05',
    title: 'Website Redesign',
    desc: 'A fresh, faster and clearer version of your current site, without losing what already works.',
    points: ['Content review', 'Modern design', 'Speed improvements', 'Clean migration'],
  },
  {
    no: '06',
    title: 'Website Care',
    desc: 'Updates, fixes and small changes handled for you, so your site stays current and safe.',
    points: ['Regular backups', 'Content updates', 'Security checks', 'WhatsApp support'],
  },
];

// Sample projects. Replace with your real work and links.
export const projects = [
  {
    no: '01',
    title: 'Bloom Store',
    kicker: 'Client project · Online store',
    desc: 'A modern store for a fashion brand with collections, cart and online payment.',
    tag: 'E-commerce',
    domain: 'bloomstore.example.com',
    url: 'https://example.com/',
    hue: 222,
  },
  {
    no: '02',
    title: 'Peak Fitness',
    kicker: 'Client project · Business website',
    desc: 'A class booking and membership website for a local fitness studio.',
    tag: 'Business',
    domain: 'peakfitness.example.com',
    url: 'https://example.com/',
    hue: 18,
  },
  {
    no: '03',
    title: 'Kora Dashboard',
    kicker: 'Web app · Team management',
    desc: 'A dashboard that tracks clients, payments and project progress in one place.',
    tag: 'Software',
    domain: 'app.kora.example.com',
    url: 'https://example.com/',
    hue: 160,
  },
  {
    no: '04',
    title: 'North Café',
    kicker: 'Client project · Hospitality',
    desc: 'A menu and reservation website that leads visitors straight to WhatsApp.',
    tag: 'Business',
    domain: 'northcafe.example.com',
    url: 'https://example.com/',
    hue: 42,
  },
  {
    no: '05',
    title: 'Nova Agency',
    kicker: 'Client project · Portfolio',
    desc: 'A bold portfolio for a creative agency with project case studies.',
    tag: 'Portfolio',
    domain: 'novaagency.example.com',
    url: 'https://example.com/',
    hue: 280,
  },
  {
    no: '06',
    title: 'Learnly',
    kicker: 'Web app · Education',
    desc: 'A small learning platform with lessons, progress tracking and quizzes.',
    tag: 'Software',
    domain: 'learnly.example.com',
    url: 'https://example.com/',
    hue: 200,
  },
];

export const processSteps = [
  {
    no: '01',
    title: 'Discovery',
    subtitle: 'Tell me what you need',
    desc: 'We talk about your goals, your audience and what the website must do for you.',
    outcome: 'A shared understanding of your project.',
  },
  {
    no: '02',
    title: 'Plan',
    subtitle: 'Agree the scope',
    desc: 'I confirm the pages, features, timeline and cost in writing before any work starts.',
    outcome: 'A clear proposal you can review.',
  },
  {
    no: '03',
    title: 'Design & Build',
    subtitle: 'Preview and refine',
    desc: 'I build the website and share a live preview so you can give feedback as it takes shape.',
    outcome: 'A preview of the real website.',
  },
  {
    no: '04',
    title: 'Launch & Support',
    subtitle: 'Go live with help',
    desc: 'I publish the site, connect your domain and stay available for fixes and updates.',
    outcome: 'A live website and clear support terms.',
  },
];

export const packages = [
  {
    label: 'STARTER · ONE PAGE',
    title: 'A strong first impression.',
    price: '₦150,000',
    priceNote: 'one-time · from',
    desc: 'Perfect for a launch, a campaign or a business that needs one focused page.',
    features: [
      'One responsive landing page',
      'Contact or WhatsApp button',
      'Basic search engine setup',
      'Mobile-first design',
      'Launch in 5–7 days',
    ],
    cta: 'Start with a landing page',
    dark: false,
  },
  {
    label: 'GROWTH · BUSINESS SITE',
    title: 'Your complete online home.',
    price: '₦400,000',
    priceNote: 'one-time · from',
    desc: 'A full website with the pages your customers expect, built to bring in enquiries.',
    features: [
      'Up to 8 designed pages',
      'Admin or easy content updates',
      'Enquiry forms and integrations',
      'Analytics and SEO basics',
      '30 days of launch support',
    ],
    cta: 'Build your business site',
    dark: true,
    featured: true,
  },
  {
    label: 'CARE · MONTHLY PLAN',
    title: 'Keep your site in good shape.',
    price: '₦25,000',
    priceNote: 'per month',
    desc: 'For existing websites that need regular updates, small changes and a quick helper.',
    features: [
      'Hosting and maintenance checks',
      'Monthly backups and updates',
      'Small text and image changes',
      'WhatsApp technical support',
      'Cancel with 30 days notice',
    ],
    cta: 'Ask about website care',
    dark: false,
  },
];

export const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'A landing page starts from ₦150,000, a full business website from ₦400,000, and a web application from ₦1,500,000. Every project gets a written quote that confirms the scope.',
  },
  {
    q: 'How long does it take to build?',
    a: 'A landing page usually takes 5–7 days. A business website takes 2–4 weeks. The timeline starts when you give me the content, such as text, logos and images.',
  },
  {
    q: 'Will I own my website?',
    a: 'Yes. After the final payment you own the code, design files and domain, and I help you set up hosting in your name.',
  },
  {
    q: 'What do you need from me to start?',
    a: 'Your logo, the text for each page, any images you already have, and examples of websites you like. If you do not have text yet, I can help you plan it.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. Every project includes 30 days of free fixes after launch. After that you can join a monthly care plan or ask for changes as they come.',
  },
  {
    q: 'Can you connect payments and other tools?',
    a: 'Yes. I can connect Paystack, Flutterwave, WhatsApp, email forms, Google Analytics and other tools. We agree each one before the build starts.',
  },
];

export const marqueeItems = [
  'Websites',
  'Web Apps',
  'Online Stores',
  'Landing Pages',
  'UI Design',
  'Website Care',
];
