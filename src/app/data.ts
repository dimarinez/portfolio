export interface Project {
  id: string;
  name: string;
  index: string;
  category: 'Flagship / Enterprise' | 'Independent / Creative';
  image: string;
  year: string;
  role: string;
  context: string;
  url?: string;
  stack: string[];
  overview: string;
  outcome: string;
  credit: string;
  galleryImages: string[];
  contributions: string[];
}

export const projects: Project[] = [
  {
    id: 'pga',
    name: 'PGA TOUR Superstore',
    index: '01',
    category: 'Flagship / Enterprise',
    image: '/screenshots/pga.png',
    year: '2021-2025',
    role: 'Senior Full Stack Developer',
    context: 'Capgemini America',
    stack: ['React', 'SFCC', 'uSchedule API', 'Bootstrap'],
    overview:
      'A booking flow for golf fittings and lessons within a high-traffic commerce platform.',
    outcome:
      'Connected React, Salesforce Commerce Cloud, and uSchedule in one responsive experience.',
    credit: 'Built with the Capgemini delivery team.',
    galleryImages: [
      '/screenshots/pga.png',
      '/projects/pga.png',
      '/projects/pga-4.png',
      '/projects/pga-5.png',
    ],
    contributions: [
      'Led the React booking experience',
      'Connected Salesforce Commerce Cloud with uSchedule',
      'Built an accessible flow for fittings and lessons',
    ],
  },
  {
    id: 'ugg',
    name: 'UGG',
    index: '02',
    category: 'Flagship / Enterprise',
    image: '/screenshots/ugg.png',
    year: '2020-2021',
    role: 'Lead Software Engineer',
    context: 'Deckers Outdoor',
    stack: ['SFRA', 'JavaScript', 'ISML', 'Commerce Cloud'],
    overview:
      'Commerce features for the shared platform behind Deckers\' North American brands.',
    outcome:
      'Shipped production storefront work while leading the pre-checkout team.',
    credit: 'Built in-house at Deckers Outdoor.',
    galleryImages: [
      '/screenshots/ugg.png',
      '/projects/ugg.png',
      '/projects/ugg-1.png',
    ],
    contributions: [
      'Built reusable features for a multi-brand SFRA platform',
      'Led internal engineers and delivery partners',
      'Turned product requirements into clear technical plans',
    ],
  },
  {
    id: 'asics',
    name: 'ASICS',
    index: '03',
    category: 'Flagship / Enterprise',
    image: '/screenshots/asics.png',
    year: '2021-2025',
    role: 'Senior Full Stack Developer',
    context: 'Capgemini America',
    stack: ['Next.js', 'Contentstack', 'Material UI', 'React Hook Form'],
    overview:
      'A reusable form system for regional content, validation, and brand consistency.',
    outcome:
      'Made contact and warranty flows easier to adapt across global markets.',
    credit: 'Built with the Capgemini delivery team.',
    galleryImages: [
      '/screenshots/asics.png',
      '/projects/asics.png',
      '/projects/asics-1.png',
      '/projects/asics-2.png',
    ],
    contributions: [
      'Built dynamic forms with Next.js and Material UI',
      'Connected regional content through Contentstack',
      'Standardized validation and interface patterns',
    ],
  },
  {
    id: 'prana',
    name: 'prAna',
    index: '04',
    category: 'Flagship / Enterprise',
    image: '/screenshots/prana.png',
    year: '2016-2019',
    role: 'Web Developer II',
    context: 'prAna / Columbia Sportswear',
    stack: ['SFCC', 'AEM', 'JavaScript', 'Optimizely'],
    overview:
      'A commerce modernization spanning migration, shopping tools, editorial content, and CMS workflows.',
    outcome:
      'Moved the brand to Salesforce Commerce Cloud and streamlined publishing and testing.',
    credit: 'Built in-house at prAna Living.',
    galleryImages: [
      '/screenshots/prana.png',
      '/projects/prana.png',
      '/projects/prana-1.png',
      '/projects/prana-2.png',
      '/projects/prana-3.png',
    ],
    contributions: [
      'Contributed to the Salesforce commerce migration',
      'Built shopping tools, fit guides, and editorial experiences',
      'Created AEM workflows and supported Optimizely testing',
    ],
  },
  {
    id: 'disney',
    name: 'Disney',
    index: '05',
    category: 'Flagship / Enterprise',
    image: '/screenshots/disney.png',
    year: '2021-2025',
    role: 'Senior Full Stack Developer',
    context: 'Capgemini America',
    stack: ['SFRA', 'Apple Pay', 'JavaScript', 'Postman'],
    overview:
      'SFRA storefront and checkout work focused on polish, reliability, and reuse.',
    outcome:
      'Helped deliver secure Apple Pay checkout and stronger frontend standards.',
    credit: 'Built with the Capgemini delivery team.',
    galleryImages: [
      '/screenshots/disney.png',
      '/projects/disney.png',
      '/projects/disney-1.png',
      '/projects/disney-2.png',
      '/projects/disney-3.png',
      '/projects/disney-4.png',
    ],
    contributions: [
      'Built reusable SFRA interface components',
      'Led and validated the Apple Pay integration',
      'Established shared frontend standards',
    ],
  },
  {
    id: 'inkfire',
    name: 'Inkfire',
    index: '06',
    category: 'Flagship / Enterprise',
    image: '/projects/inkfire/template-workspace.png',
    year: '2025-2026',
    role: 'Lead Full Stack Developer',
    context: 'REN Athletics / Elyon Technology',
    stack: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    overview:
      'A production platform that turns uniform artwork and roster data into print-ready files.',
    outcome:
      'Unified templates, personalization, assets, orders, and production output in one workspace.',
    credit:
      'Built for REN Athletics through Elyon Technology. Screens use local test data.',
    galleryImages: [
      '/projects/inkfire/template-workspace.png',
      '/projects/inkfire/personalization-editor.png',
      '/projects/inkfire/paired-garment-workflow.png',
      '/projects/inkfire/order-management.png',
      '/projects/inkfire/font-library.png',
    ],
    contributions: [
      'Led the React, Django, and data architecture',
      'Designed live garment-personalization tools',
      'Automated artwork validation and production files',
    ],
  },
  {
    id: 'groove-motive',
    name: 'Groove Motive Records',
    index: '07',
    category: 'Independent / Creative',
    image: '/projects/groove-motive/hero-2026.jpg',
    year: '2025-2026',
    role: 'Lead Designer / Frontend Developer',
    context: 'Chize LLC / Independent engagement',
    url: 'https://www.groovemotiverecs.com/',
    stack: ['React', 'Three.js', 'GSAP', 'WebGL'],
    overview:
      'An immersive site for a Los Angeles record label, with releases, events, video, and a 3D listening room.',
    outcome:
      'Turned the music catalog into a responsive visual world fans can explore.',
    credit: 'Independent client work through Chize LLC.',
    galleryImages: [
      '/projects/groove-motive/hero-2026.jpg',
      '/projects/groove-motive/gallery-controls-2026.jpg',
      '/projects/groove-motive/releases-2026.jpg',
      '/projects/groove-motive/events-2026.jpg',
      '/projects/groove-motive/videos-2026.jpg',
      '/projects/groove-motive/about.jpg',
    ],
    contributions: [
      'Designed and built the core label experience',
      'Created an interactive WebGL listening room',
      'Built a responsive visual system with React, Three.js, and GSAP',
    ],
  },
  {
    id: 'there-is-a-light',
    name: 'There Is A Light Foundation',
    index: '08',
    category: 'Independent / Creative',
    image: '/projects/there-is-a-light/hero.jpg',
    year: '2025-2026',
    role: 'Lead Designer / Full Stack Developer',
    context: 'Chize LLC / Independent engagement',
    url: 'https://thereisalightfoundation.org/',
    stack: ['Next.js', 'Payload CMS', 'MongoDB', 'Responsive UI'],
    overview:
      'A nonprofit platform for scholarships, resources, stories, and impact.',
    outcome:
      'Paired a responsive public site with custom publishing and grant workflows.',
    credit: 'Independent client work through Chize LLC.',
    galleryImages: [
      '/projects/there-is-a-light/hero.jpg',
      '/projects/there-is-a-light/mission.jpg',
      '/projects/there-is-a-light/impact-feature.jpg',
      '/projects/there-is-a-light/scholar-story.jpg',
      '/projects/there-is-a-light/scholar-archive.jpg',
      '/projects/there-is-a-light/grant-process.jpg',
    ],
    contributions: [
      'Built the Next.js site and Payload CMS',
      'Modeled programs, reports, profiles, and testimonials',
      'Simplified applications, video submissions, and donations',
    ],
  },
  {
    id: 'sackcloth',
    name: 'Sackcloth & Ashes',
    index: '09',
    category: 'Independent / Creative',
    image: '/screenshots/sackcloth.png',
    year: '2020',
    role: 'Shopify Developer',
    context: 'Independent engagement',
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CMS'],
    overview:
      'A custom Shopify storefront for a mission-driven brand.',
    outcome:
      'Created a tailored theme with flexible publishing tools and branded interactions.',
    credit: 'Direct independent client work.',
    galleryImages: [
      '/screenshots/sackcloth.png',
      '/projects/sackcloth.png',
      '/projects/sackcloth-1.png',
      '/projects/sackcloth-2.png',
      '/projects/sackcloth-3.png',
    ],
    contributions: [
      'Built a custom Shopify theme with Liquid',
      'Created reusable publishing sections',
      'Added branded interactions and components',
    ],
  },
];

export const proofPoints = [
  { value: '10+', label: 'Years in production' },
  { value: '15+', label: 'Commerce launches' },
  { value: '4', label: 'Published apps' },
  { value: '01', label: 'Salesforce credential' },
];

export const capabilities = [
  'Frontend architecture',
  'Commerce platforms',
  'Web applications',
  'Internal tools',
  'CMS engineering',
  'API integrations',
];

export const experience = [
  {
    years: '2026-NOW',
    company: 'Elyon Technology',
    role: 'Lead Developer',
    focus: 'Warehouse operations and product-design software',
  },
  {
    years: '2025-2026',
    company: 'Chize LLC',
    role: 'Founder / Principal Developer',
    focus: 'Mobile apps, custom CMS, commerce, and immersive web',
  },
  {
    years: '2021-2025',
    company: 'Capgemini America',
    role: 'Senior Full Stack Developer',
    focus: 'Enterprise commerce and multi-brand platform delivery',
  },
  {
    years: '2020-2021',
    company: 'Deckers Outdoor',
    role: 'Lead Software Engineer',
    focus: 'Multi-brand SFRA platform and team leadership',
  },
  {
    years: '2016-2019',
    company: 'prAna Living',
    role: 'Web Developer II',
    focus: 'Commerce modernization, CMS tools, and experimentation',
  },
];
