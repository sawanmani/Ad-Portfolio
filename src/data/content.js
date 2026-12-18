// Single source of truth for ALL copy, links & content.
// Edit personal text ONLY here — never inside components.

export const profile = {
  name: 'Adarsh Mani Tripathi',
  wordmark: 'A.D.A.R.S.H',
  role: 'Software Engineer · Web · AI/ML · QA',
  status: 'Now building · Open to opportunities',
  headline: {
    line1: 'Adarsh Mani',
    accent: 'Tripathi.',
  },
  intro:
    'I build accessible web interfaces and applied AI tools. My work spans sign-language communication, community search and a hackathon team called TechBound.',
  badge: 'PORTFOLIO / 2026',
  primaryCta: { label: 'Hire me', href: '#contact' },
  secondaryCta: { label: 'Explore live sites', href: '#websites' },
};

export const zipCover = {
  title: 'Portfolio cover',
  mark: 'AMT',
  pull: 'Unzip to enter. Drag down, tap or press Enter.',
  hint: 'Pull down or tap to open',
  enter: 'Enter portfolio',
  skip: 'Skip',
  key: 'Esc',
};

export const nav = [
  { label: 'Live sites', href: '#websites' },
  { label: 'Prototypes', href: '#prototypes' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const liveShowcase = {
  title: 'Working', accent: 'websites.', visit: 'Visit website', previous: 'Previous website',
  next: 'Next website', chooser: 'Choose a website',
  hint: 'Swipe the preview to browse. Swiping to TechBound opens its website.',
  sites: [
    {
      name: 'TechBound', field: 'Team portfolio',
      summary: 'The archive I built for our hackathon team. Meet the builders, explore our projects and browse our competition record.',
      url: 'https://techboundapp.xyz/', image: '/images/live-techbound.webp', openOnSwipe: true,
      alt: 'TechBound Club Records homepage with the Hack-e-Awadh award card against a city skyline.'
    },
    {
      name: 'Verdat', field: 'Software comparisons',
      summary: 'Compare the pricing, trade-offs and sources behind software choices for small teams.',
      url: 'https://verdat.tech/', image: '/images/live-verdat.webp',
      alt: 'Verdat homepage with a software comparison search and a featured email marketing guide.'
    },
    {
      name: 'CraftSurge Studio', field: 'Full-stack development',
      summary: 'Explore custom websites and web apps, then use the build planner to scope a project with the studio.',
      url: 'https://craftsurge-studio.vercel.app/', image: '/images/live-craftsurge.webp',
      alt: 'CraftSurge Studio homepage with an interactive build preview and a project planner.'
    },
    {
      name: 'MissingWhisper', field: 'Accessible communication',
      summary: 'A conversation across Indian Sign Language and speech, with real-time signing and captions.',
      url: 'https://missingwhisper.vercel.app/', image: '/images/live-missingwhisper.webp',
      alt: 'MissingWhisper homepage with its accessibility controls and sign language introduction.'
    },
    {
      name: 'ReceiptSnap', field: 'Freelancer tools',
      summary: 'A receipt scanner for Indian freelancers. Capture an expense, identify UPI payments and keep records together for tax time.',
      url: 'https://recieptsnap-frontend.vercel.app/', image: '/images/live-receiptsnap.webp',
      alt: 'ReceiptSnap homepage introducing smart receipt scanning for freelancers.'
    }
  ]
};

export const socials = {
  email: 'mailto:adarshmtripathi@zohomail.in',
  github: 'https://github.com/sawanmani',
  linkedin: 'https://www.linkedin.com/in/adarsh-mani-tripathi',
};

export const heroImage = {
  cutout: '/images/hero-cutout.webp',
  cutoutHover: '/images/hero-cutout-hover.webp',
  cardBg: '/images/hero-card-bg.webp',
  alt: 'Portrait of Adarsh Mani Tripathi',
  poseLabel: 'Toggle portrait pose',
  captionName: 'Adarsh Mani Tripathi',
  captionRole: 'Software Engineer · Web · AI/ML · QA',
};

export const about = {
  bio: 'I’m Adarsh Mani Tripathi — a Computer Science Engineering undergraduate with hands-on experience across frontend web development, applied machine learning and software quality. I build responsive, scalable web apps with JavaScript, React and Angular, integrate REST APIs, and experiment with ML using Python, TensorFlow and Google Cloud Vertex AI — always with a debugger-and-code-review mindset.',
  stats: [
    { value: '100+', label: 'Cloud skill badges' },
    { value: '1', label: 'Published research' },
    { value: '9.0', label: 'SGPA · Distinction' },
  ],
};

export const projects = [
  {
    title: 'MissingWhisper',
    tag: 'HackIndia 2026 · Team TechBound',
    subtitle: 'Real-time Indian Sign Language platform — bidirectional ISL ⇄ speech translation with WebRTC calls, MediaPipe sign detection, 3D sign avatar & captioned group rooms',
    href: 'https://github.com/HackIndiaXYZ/hackindia-ai-cybertech-hackathon-2026-techbound',
    thumb: '/images/project-8.webp',
    stack: ['React', 'TypeScript', 'WebRTC', 'MediaPipe', 'PyTorch'],
    badge: 'Latest build',
  },
  {
    title: 'KaushalPath',
    tag: 'SIH 2026 · PSID 26241',
    subtitle: 'AI career counselling with family decision-support for vocational education — explainable recommendations, Hindi/English Family Room, FastAPI + React PWA',
    href: 'https://github.com/sawanmani/kaushalpath',
    thumb: '/images/project-7.webp',
    stack: ['React', 'FastAPI', 'Vertex AI'],
  },
  {
    title: 'Commudle Sense',
    tag: 'Hack-E-Awadh · Runner-Up',
    subtitle: 'Community-sensing platform — Lucknow AI Labs hackathon build (Python)',
    href: 'https://github.com/sawanmani/Commudle-Sense',
    thumb: '/images/project-1.webp',
    stack: ['Python', 'Data Sensing'],
  },
  {
    title: 'VoiceTrace',
    tag: 'SIH 2026 · Internal Winner',
    subtitle: 'Voice-first application — Smart India Hackathon internal winner (PSID 26104)',
    href: 'https://github.com/sawanmani/VoiceTrace',
    thumb: '/images/project-2.webp',
    stack: ['Python', 'Speech AI'],
  },
  {
    title: 'J.U.N.I.O.R',
    tag: 'AI Assistant',
    subtitle: 'Jarvis-style helper — Google search + YouTube Music API in live on-page widgets',
    href: 'https://github.com/sawanmani/Junior-AI-Assistant',
    thumb: '/images/project-3.webp',
    stack: ['JavaScript', 'Google API'],
  },
  {
    title: "Sawan's Buddy",
    tag: 'Telegram AI Bot',
    subtitle: 'Qwen3 (via OpenRouter) answers with Supabase conversation memory, hosted on Render',
    href: 'https://github.com/sawanmani/myBuddy',
    thumb: '/images/project-4.webp',
    stack: ['Qwen3', 'Supabase', 'Render'],
  },
  {
    title: 'ReceiptSnap',
    tag: 'AI Expense Tracker',
    subtitle: 'Smart receipt scanning — AI extracts UPI payments & merchants, auto-categorizes expenses, exports tax-ready reports for Indian freelancers',
    href: 'https://github.com/sawanmani/recieptsnap-frontend',
    thumb: '/images/project-5.webp',
    stack: ['TypeScript', 'React', 'Vite'],
  },
  {
    title: 'Gcloud-Labs',
    tag: 'Google Cloud',
    subtitle: 'Hands-on Google Cloud skill-bootcamp lab exercises & scripts',
    href: 'https://github.com/sawanmani/Gcloud-Labs',
    thumb: '/images/project-6.webp',
    stack: ['Google Cloud', 'CI/CD'],
  },
];

export const featured = {
  title: 'Featured project',
  items: projects.slice(0, 3),
};

export const skills = {
  // kind drives the category accent colour (same language as timeline dots)
  categories: [
    {
      kind: 'frontend',
      label: 'Frontend Engineering',
      items: [
        'JavaScript (ES6+)',
        'React',
        'Angular',
        'HTML5',
        'CSS3',
        'Responsive Design',
      ],
    },
    {
      kind: 'aiml',
      label: 'AI / ML',
      items: [
        'Python',
        'Machine Learning',
        'TensorFlow / Keras',
        'Vertex AI',
        'Prompt Design',
      ],
    },
    {
      kind: 'cloud',
      label: 'Cloud, Data & APIs',
      items: [
        'Google Cloud',
        'Firebase',
        'MySQL',
        'BigQuery',
        'Data Analytics',
        'REST APIs',
      ],
    },
    {
      kind: 'craft',
      label: 'Workflow & Quality',
      items: [
        'Git & GitHub',
        'CI/CD',
        'Figma',
        'Cross-Browser Testing',
        'Code Review',
      ],
    },
  ],
};

export const timeline = [
  {
    kind: 'edu',
    start: 202309,
    period: 'Sep 2023 — Jun 2027',
    title: 'B.Tech, Computer Science Engineering',
    org: 'Dr. Shakuntala Misra National Rehabilitation University (DSMNRU), Lucknow',
    desc: 'Coursework: DSA, OS, DBMS, Machine Learning, Cybersecurity & Software Engineering. First Division with Distinction (SGPA 9.0) in Semester 6.',
  },
  {
    kind: 'work',
    start: 202310,
    period: '2023 — Present',
    title: 'Frontend Web Developer',
    org: 'Freelance / Academic Projects · Lucknow',
    desc: 'Built responsive, high-performance web apps with JavaScript, HTML5, CSS3 & Angular — reusable components, REST API integration, DevTools debugging, cross-browser testing and Figma-driven UI/UX.',
  },
  {
    kind: 'work',
    start: 202404,
    period: '2024',
    title: 'Open Source Contributor',
    org: 'GirlScript Summer of Code 2024 (Extended)',
    desc: 'Selected among thousands; contributed to open-source web projects with Git/GitHub workflows — code review, pull-request evaluation and issue tracking.',
  },
  {
    kind: 'work',
    start: 202501,
    period: '2025',
    title: 'Google Cloud Arcade Facilitator',
    org: 'Google · Cohort 1 (National Program)',
    desc: 'Facilitated hands-on GCP learning (Vertex AI, Cloud Functions, Cloud Run, CI/CD), mentored peers on deployment & ML fundamentals, and earned 100+ skill badges.',
  },
  {
    kind: 'project',
    start: 202506,
    period: '2025',
    title: 'J.U.N.I.O.R — AI Assistant',
    org: 'Personal Project',
    desc: 'Built a Jarvis-style assistant that searched anything on Google and played songs via the YouTube Music API inside live on-page widgets.',
  },
  {
    kind: 'edu',
    start: 202603,
    period: 'Mar 2026',
    title: 'Research Publication — NCMPCS-2026',
    org: 'DSMNRU, Lucknow · National Conference',
    desc: 'Co-authored & presented “The Triad of Trust: Cybersecurity, Privacy and Ethical Issue in AI” on responsible AI deployment.',
  },
  {
    kind: 'award',
    start: 202608,
    period: '2026',
    title: '1st Rank — SIH Internal Hackathon',
    org: 'Smart India Hackathon · Internal Round',
    desc: 'Won 1st rank with VoiceTrace (Problem Statement ID 26104).',
  },
  {
    kind: 'award',
    start: 202609,
    period: '26 Sep 2026',
    title: 'Runner-Up — Hack-E-Awadh',
    org: 'Lucknow AI Labs · Hackathon',
    desc: 'Built Commudle Sense and finished runner-up among competing teams at Hack-E-Awadh.',
  },
];

export const contact = {
  heading: "Let's build something",
  sub: 'Open to frontend / web-development roles, internships, collaborations and open-source.',
  emailLabel: 'adarshmtripathi@zohomail.in',
  copyLabel: 'Copy email',
  copiedLabel: 'Copied',
};

const GC_PROFILE =
  'https://www.skills.google/public_profiles/4c5f929b-2b45-4505-ad05-154d2f03b57f';

export const certifications = [
  { year: '2026', title: 'NCMPCS-2026 — Research Paper Presentation', issuer: 'DSMNRU, Lucknow', link: '#' },
  { year: '2025', title: 'Google Cloud Arcade Facilitator — Cohort 1', issuer: 'Google Cloud', link: GC_PROFILE },
  { year: '2025', title: 'Level 3: AI Readiness', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2025', title: 'Responsible AI: Applying AI Principles', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2025', title: 'Use Machine Learning APIs on Google Cloud', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2025', title: 'Build a Data Warehouse with BigQuery', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2025', title: 'Build Serverless Apps with Cloud Run Functions', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2025', title: 'Manage Kubernetes in Google Cloud', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2025', title: 'Gemini for Data Scientists & Analysts', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2024', title: 'Introduction to Generative AI', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2024', title: 'Level 1: Application Development & Deployment', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2024', title: 'Level 2: Machine Learning and AI Skills', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2024', title: 'Derive Insights from BigQuery Data', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2024', title: 'Implement Cloud Security Fundamentals', issuer: 'Google Cloud Skills Boost', link: GC_PROFILE },
  { year: '2024', title: 'Data Analytics Job Simulation', issuer: 'Deloitte Australia / Forage', link: '#' },
];

export const credentialsLink = {
  href: GC_PROFILE,
  label: 'View all 100+ badges on my Google Cloud Skills Boost profile →',
};

export const footer = {
  note: 'Designed & built by Adarsh Mani Tripathi — 2026.',
  backToTop: 'Back to top ↑',
};

export const fence = {
  title: 'Working', accent: 'prototypes.', nav: 'Prototypes', id: 'prototypes',
  href: '/prototypes/fence-planner/', back: '/#prototypes', backText: 'All prototypes',
  name: 'Fence Planner', field: 'Home services · Interactive demo',
  story: 'A homeowner can picture a new fence and ask for a quote, even before measuring the yard. Try a style here or open the full planner.',
  launch: 'Open fence planner', intro: 'Preview a vinyl fence and prepare a message for your installer.',
  styles: ['Privacy', 'Semi-privacy', 'Picket', 'Ranch'],
  finishes: ['Porcelain', 'Sandstone', 'Cedar', 'Graphite'],
  style: 'Fence style', finish: 'Colour', length: 'Approximate length', unknown: 'I’m not sure',
  gates: 'Gates', more: 'Add a gate', less: 'Remove a gate', ft: 'ft',
  location: 'Town or city', optional: 'optional', townHint: 'e.g. Niagara Falls',
  error: 'Enter 1 to 99,999 feet or select “I’m not sure”.',
  reset: 'Reset', day: 'Daylight', evening: 'Sunset', view: 'Change lighting', preview: 'Live preview',
  open: 'Open gates', close: 'Close gates', gatesNote: 'The illustration shows up to three gates.',
  summary: 'Your quote request', notes: 'Extra details', notesHint: 'e.g. Please include removal of my old fence.',
  edit: 'Edit message', done: 'Done', copy: 'Copy message', save: 'Save text', share: 'Copy design link',
  privacy: 'Demo only. No request is sent. Shared links include design choices only.',
  confirmReset: 'Reset the design and clear your edits?', update: 'Use new choices and replace your edited message?',
  invalid: 'Check the length to complete your request.', empty: 'Enter a message first.',
  copied: 'Message copied. Paste it into an email or enquiry form.',
  shared: 'Design link copied. Town, notes and message edits stay private.',
  select: 'Copy the selected text on your device.', downloaded: 'Your text file is ready.',
  edited: 'Custom message', request: 'View request', file: 'fence-request.txt',
  lengthUnknown: 'Length unknown', unit: n => n === 1 ? 'foot' : 'feet',
  gateCount: n => n + (n === 1 ? ' gate' : ' gates'),
  illustration: (style, finish) => 'Illustration of a ' + finish.toLowerCase() + ' ' + style.toLowerCase() + ' fence in a garden',
  message: (type, finish, length, gates, town, notes) => {
    const size = length === null ? '' : 'about ' + length + ' ' + fence.unit(length) + ' of ';
    const where = town ? ' in ' + town : '';
    const help = length === null ? ' I’d like help measuring the fence line.' : '';
    return 'Hi, could I get a quote for ' + size + finish.toLowerCase() + ' vinyl ' +
      type.toLowerCase() + ' fencing with ' + (gates ? fence.gateCount(gates) : 'no gates') +
      where + '?' + help + (notes ? '\n\n' + notes : '');
  },
};

export const kit = {
  url: '/products/fence-planner/', short: 'Get the editable website kit',
  studio: 'CraftSurge Studio', home: 'https://craftsurge-studio.vercel.app/', back: 'Prototypes',
  category: 'Fence Planner Kit', title: 'Let homeowners', em: 'see it first.',
  intro: 'Give visitors a way to visualize a fence and send you a useful quote request, even if they haven’t measured their yard yet.',
  inr: '₹2,499', or: 'or', usd: 'US$35', terms: 'One-time purchase for one business.',
  cta: 'Enquire by email', demo: 'Try the planner', email: 'craftsurge1@gmail.com',
  process: 'Opens an email draft. Confirm payment and delivery directly with',
  business: 'Preview your business name', example: 'Your Fence Company',
  subject: 'Fence Planner Kit enquiry',
  body: 'Hi CraftSurge, I’m interested in the Fence Planner Kit for one business. Please confirm the price, payment options and delivery details.',
  steps: [
    ['Set your brand', 'Open the included editor, choose from four colour themes and add your public quote inbox. No coding needed.'],
    ['Publish one file', 'Download the editable HTML page and upload it to your website. The illustrations and controls are built in.'],
    ['Receive better briefs', 'Visitors choose a style, finish, length and gates. They can edit the request, then send it through their own email app.'],
  ],
  bounds: 'The ZIP includes an offline editor and setup guide. Hosting, installation and CRM integration are separate. This is a visual planning tool. Your team sets the final quote.',
};
