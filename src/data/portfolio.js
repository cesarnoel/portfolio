// =============================================================
//  Portfolio content — Cesar Noel Quiñon (CNSQ Dev)
//  Single source of truth for every section. All copy is sourced
//  from the live portfolio at https://cnsqwordpressengr.netlify.app
//  and the graphic-design gallery at
//  https://cnsqdesigns.netlify.app
// =============================================================

export const profile = {
  name: 'Cesar Noel Quiñon',
  brand: 'CNSQ Dev',
  initials: 'CN',
  role: 'Full-Stack Web Engineer',
  greeting: "Hello, I'm Cesar Noel",
  available: "Have a WordPress project or need ongoing maintenance? Let's talk.",
  location: 'Davao City, Philippines',
  email: 'cnsqdesigns@gmail.com',
  replyNote: 'Responds to all inquiries as soon as possible',
  tagline:
    'Full-Stack Web Engineer based in Davao City, Philippines. I build custom WordPress sites and WooCommerce stores, then keep them fast, secure, and running — so you can focus on the business instead of the website.',
  portrait: '/media/cnsq-corppic_final.png',
  portraitAlt: 'Portrait of Cesar Noel Quiñon',
  logo: '/media/cnsq-logo.png',
  logoMark: '/media/cnsq-logo-mark.png',
  sinceBadge: '18+ years experience',
  bio: [
    "Hi! I'm Cesar Noel Quiñon, a WordPress developer with more than 18 years of experience specializing in custom themes, WooCommerce stores, and ongoing maintenance for businesses in the Philippines.",
    'I build websites from the ground up. Custom themes, responsive layouts, and WooCommerce setups that work properly. When existing sites need fixing, I handle security hardening, speed optimization, and update management so owners can run their business instead.',
    'My 18-plus years in graphic design shape how I approach every build. Layout, typography, and image handling are part of the work, not an afterthought. That background covers web design, print, logos, and e-book covers.',
    "If you need a site built from scratch, fixes and upgrades on an existing one, or someone to handle ongoing maintenance and design work, get in touch and we can talk through what you need.",
  ],
  values: [
    'Custom WordPress websites, including theme development and responsive design',
    'Regular updates, troubleshooting and performance monitoring',
    'Security hardening and website speed optimization',
    'Content publishing assistance and client training',
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/engrcesarnoel/', icon: 'linkedin' },
    {
      label: 'Graphic Design Works',
      href: 'https://cnsqdesigns.netlify.app',
      icon: 'external',
    },
    { label: 'Email', href: 'mailto:cnsqdesigns@gmail.com', icon: 'mail' },
  ],
};

// Words cycled through by the hero typewriter
export const heroRoles = [
  'custom WordPress sites',
  'WooCommerce stores',
  'site maintenance',
  'ongoing support',
  'graphic design',
  'Webflow & Canva',
];

// Rendered in the hero's editor panel
export const codeSnippet = [
  'export const stack = {',
  "  cms: 'WordPress, WooCommerce & Webflow',",
  "  language: 'PHP & MySQL & JavaScript',",
  "  framework: 'ReactJS',",
  "  style: 'HTML5 & CSS3',",
  "  design: 'Canva & Figma',",
  '};',
];

export const stats = [
  { value: 18, suffix: '+', label: 'Years of Full-Stack Development with WordPress Development specialty' },
  { value: 18, suffix: '+', label: 'Years of graphic design experience' },
  { value: 10, suffix: '+', label: 'Featured development projects' },
  { value: 10, suffix: '+', label: 'Graphic design pieces in the gallery' },
];

export const testimonials = [
  {
    quote: 'Cesar rebuilt our site and handled every update since. Fast, reliable, and easy to work with.',
    name: 'Practice Manager',
    company: 'Twin Ports Dermatology',
  },
  {
    quote: 'Our bookings run smoother since the speed and security work. He explains everything in plain English.',
    name: 'Clinic Owner',
    company: 'Zen Medical',
  },
  {
    quote: 'From design tweaks to maintenance, everything just gets done. Our site finally feels finished.',
    name: 'Spa Owner',
    company: 'Cool Spa',
  },
];

export const skillGroups = [
  {
    title: 'Core: WordPress Builds and Upkeep',
    icon: 'layers',
    skills: [
      { name: 'WordPress', level: 92 },
      { name: 'Theme Customization', level: 88 },
      { name: 'PHP & MySQL', level: 85 },
      { name: 'WooCommerce', level: 82 },
    ],
  },
  {
    title: 'Core: Front-End and Platforms',
    icon: 'code',
    skills: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3 & Responsive Design', level: 88 },
      { name: 'JavaScript & ReactJS', level: 75 },
      { name: 'Webflow', level: 70 },
    ],
  },
  {
    title: 'Core: Design and Media',
    icon: 'sparkles',
    skills: [
      { name: 'Graphic Design', level: 88 },
      { name: 'Canva & Adobe Creative Suite', level: 85 },
      { name: 'UI/UX Design', level: 82 },
      { name: 'E-Book & Print Design', level: 80 },
    ],
  },
];

export const projectsIntro = {
  eyebrow: 'Portfolio',
  title: 'Recent Development Projects',
  lead: "I keep WordPress sites running. Custom themes when a build needs to be done properly. Maintenance when updates, security, and speed are eating your week. Design work when the visual side matters. One person covering the full picture.",
};

// Verbatim service bullets from the live portfolio.
const buildAndMaintain = [
  'Responsive company site presented with a custom theme setup',
  'Scheduled updates plus troubleshooting when issues come up',
  'Publishing support and one-on-one walkthroughs for staff',
];

const twinPortsHighlights = [
  'Hardened login, updates and backups for a dermatology practice site',
  'Image compression and caching to keep service pages loading fast',
  'Uptime monitoring with fixes applied before patients notice issues',
];

const zenMedicalHighlights = [
  'Stabilized appointment and contact flows on a medical clinic site',
  'Security cleanup plus form spam protection for patient enquiries',
  'Content update support and staff walkthroughs after each change',
];

const coolSpaHighlights = [
  'Refreshed service and booking pages for a spa and wellness business',
  'Speed pass on galleries and sliders so treatments showcase cleanly',
  'Ongoing plugin updates and troubleshooting between promotions',
];

const demoBullets = [
  'Marketing-style layout showing page structure and calls to action.',
  'Security basics and image compression applied as a working example.',
];

const wordpressTags = ['WordPress', 'PHP / MySQL', 'CSS', 'Graphic Design'];

export const projects = [
  {
    id: 'aib-private-investigations',
    title: 'AIB Private Investigations',
    kind: 'Client website',
    image: '/media/projects/screenshot-1.jpg',
    tagline: 'Custom WordPress website for a private investigations firm, with ongoing maintenance and client training.',
    highlights: buildAndMaintain,
    tags: wordpressTags,
    links: { live: 'http://aib-inc.com' },
    cta: 'View Project',
  },
  {
    id: 'easy-math-skills',
    title: 'Easy Math Skills',
    kind: 'Client website',
    image: '/media/projects/screenshot-2.jpg',
    tagline: 'Custom WordPress website for a math tutoring service, with ongoing maintenance and client training.',
    highlights: [
      'Creating and customizing website using WordPress, including themes and responsive design',
      'Regular updates, troubleshooting, and performance monitoring',
      'Assisting with content publishing and training clients',
    ],
    tags: wordpressTags,
    links: { live: 'https://www.easymathskills.com/' },
    cta: 'View Project',
  },
  {
    id: 'twin-ports-dermatology',
    title: 'Twin Ports Dermatology',
    kind: 'Client website',
    image: '/media/projects/screenshot-3.jpg',
    tagline: 'WordPress maintenance for a dermatology practice: security hardening and speed work.',
    highlights: twinPortsHighlights,
    tags: wordpressTags,
    links: { live: 'https://www.twinportsderm.com/' },
    cta: 'View Project',
  },
  {
    id: 'zen-medical',
    title: 'Zen Medical',
    kind: 'Client website',
    image: '/media/projects/screenshot-5.jpg',
    tagline: 'WordPress maintenance for a medical clinic site: security hardening and speed work.',
    highlights: zenMedicalHighlights,
    tags: wordpressTags,
    links: { live: 'https://www.zenamedical.com/' },
    cta: 'View Project',
  },
  {
    id: 'cool-spa',
    title: 'Cool Spa',
    kind: 'Client website',
    image: '/media/projects/screenshot-6.jpg',
    tagline: 'WordPress maintenance for a spa and wellness business: security hardening and speed work.',
    highlights: coolSpaHighlights,
    tags: wordpressTags,
    links: { live: 'https://www.coolspa.com/' },
    cta: 'View Project',
  },
  {
    id: 'demo-mobile-app',
    title: 'Demo Mobile App',
    kind: 'Demo build',
    image: '/media/projects/screenshot-9.jpg',
    tagline: 'Demo application website designed and built with Webflow and Canva imagery.',
    highlights: demoBullets,
    tags: ['Webflow', 'Canva (Images)', 'Demo'],
    links: { live: 'https://sample-application-website.webflow.io/' },
    cta: 'View Demo',
  },
  {
    id: 'demo-ecommerce',
    title: 'Demo E-Commerce Site',
    kind: 'Demo build',
    image: '/media/projects/screenshot-10.jpg',
    tagline: 'Demo online store built with WordPress, WooCommerce and Canva imagery.',
    highlights: demoBullets,
    tags: ['WordPress', 'WooCommerce', 'Canva (Images)', 'Demo'],
    links: { live: 'https://dev-wooconmmerce-kadence.pantheonsite.io/' },
    cta: 'View Demo',
  },
  {
    id: 'simple-todo-app',
    title: 'My Simple To-Do List App',
    kind: 'Demo build',
    image: '/media/projects/todo.png',
    tagline: 'Simple to-do list application built with React and deployed on Vercel.',
    highlights: demoBullets,
    tags: ['React', 'JavaScript', 'Vercel', 'Demo'],
    links: { live: 'https://simple-to-do-cu8c.vercel.app' },
    cta: 'View Demo',
  },
  {
    id: 'tommy-chong-cbd',
    title: "Tommy Chong's CBD",
    kind: 'Client website',
    image: '/media/projects/screenshot-11.png',
    tagline: 'Full-stack WordPress/WooCommerce development with Shopify sync',
    highlights: [
      'Created custom WooCommerce product templates',
      'Updated WooCommerce product pricing and details across catalog',
      'Implemented custom scripts for Shopify -> WooCommerce data sync',
      'Custom HTML/CSS integration within Elementor page builder'
    ],
    tags: ['WordPress', 'WooCommerce', 'Shopify', 'PHP / MySQL', 'CSS', 'Elementor', 'JavaScript', 'Graphic Design'],
    links: { live: 'https://getchongcbd.com' },
    cta: 'View Project'
  },
  {
    id: 'cheech-and-chong',
    title: 'Cheech and Chong',
    kind: 'Client website',
    image: '/media/projects/screenshot-12.png',
    tagline: 'Shopify theme customization, landing page design, product merchandising',
    highlights: [
      'Custom Shopify theme sections for THC Drinks, Edibles, THC Shots, Vapes, Tinctures collections',
      'Designed and built Cruise Crews landing page and Good Vibes/Nice Dreams product pages',
      'Custom HTML/CSS/Liquid integration for product filters, countdown timers, trust badges',
      'Under construction banner system with product gating logic'
    ],
    tags: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript', 'Graphic Design', 'E-commerce'],
    links: { live: 'https://cheechandchong.com' },
    cta: 'View Project'
  }
];

// Graphic Design Works — content from the companion gallery
// (https://cnsqdesigns.netlify.app). Only genuine client/design
// pieces are shown below: stock Canva template fills (hero banner, portfolio
// sample photos, abstract backgrounds, the fox illustration, section header
// art and the contact photo) are intentionally excluded.
export const designWorks = {
  eyebrow: 'Graphic Design Works',
  title: 'Web design, print design and e-book design',
  lead: "I'm a Graphic Designer based in Davao City, Philippines. I have over 18 years of experience in the various fields of graphic design.",
  intro:
    'I am passionate about all aspects of graphic design and consider myself well-rounded in all fields, particularly web design, print design, and e-book design.',
  services: [
    {
      title: 'Web design',
      icon: 'code',
      description:
        'Design of personal and professional web pages for clients in the various industries.',
    },
    {
      title: 'Graphic design',
      icon: 'sparkles',
      description: 'Graphic design for a client in various digital marketing industry.',
    },
    {
      title: 'E-book design',
      icon: 'layers',
      description: 'Creating E-book and E-book covers for Clients.',
    },
  ],
  galleryUrl: 'https://cnsqdesigns.netlify.app',
  images: [
    {
      src: '/media/designs/web-design-coffee-site.jpg',
      alt: 'Coffee shop website design with latte art, menu and delivery panels by Cesar Noel Quiñon',
    },
    {
      src: '/media/designs/web-design-coffee-cafe.jpg',
      alt: 'Coffee Café website design with menu and locations panels by Cesar Noel Quiñon',
    },
    {
      src: '/media/designs/print-design-cupcake-logo.png',
      alt: "Jeanie's Cupcakes logo design with pink cupcake illustration by Cesar Noel Quiñon",
    },
    {
      src: '/media/designs/print-design-cupcake-banner.png',
      alt: "Jeanie's Cupcakes banner artwork with pink cupcake and ribbon by Cesar Noel Quiñon",
    },
    {
      src: '/media/designs/logo-arc-professionals.jpg',
      alt: 'ARC Professionals logo — Applied Research and Collaboration by Cesar Noel Quiñon',
    },
    {
      src: '/media/designs/illustration-fox.jpg',
      alt: 'Colorful graffiti-style fox illustration by Cesar Noel Quiñon',
    },
    {
      src: '/media/designs/ebook-getting-started-electronics.jpg',
      alt: 'Getting Started With Electronics e-book cover design by Cesar Noel Quiñon',
    },
    {
      src: '/media/designs/ebook-get-any-guy-you-want.jpg',
      alt: 'Get Any Guy You Want e-book cover design by Cesar Noel Quiñon',
    },
  ],
};

export const experience = [
  {
    role: 'Senior WordPress Engineer',
    company: 'Independent — client & agency projects',
    period: '2011 — Present',
    location: 'Davao City, Philippines',
    summary:
      'Custom WordPress websites, theme development and robust maintenance solutions for businesses.',
    bullets: [
      'Creating and customizing websites using WordPress, including themes and responsive design',
      'Regular updates, troubleshooting and performance monitoring',
      'Implementing security measures and optimizing website speed',
      'Assisting with content publishing and training clients',
    ],
    stack: ['WordPress', 'PHP / MySQL', 'WooCommerce', 'CSS'],
  },
  {
    role: 'Graphic Designer',
    company: 'Independent — digital & print',
    period: '2008 — Present',
    location: 'Davao City, Philippines',
    summary: 'Well-rounded design work across web design, print design and e-book design.',
    bullets: [
      'Design of personal and professional web pages for clients in the various industries',
      'Graphic design for a client in various digital marketing industry',
      'Creating E-book and E-book covers for Clients',
    ],
    stack: ['Canva', 'Web design', 'Print design', 'E-book design'],
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'designs', label: 'Graphic Design Works' },
  { id: 'contact', label: 'Contact' },
];
