export interface Media {
  kind: 'image' | 'video' | 'pdf' | 'comparison'
  src: string
  title: string
  alt?: string
  poster?: string
  captions?: string
  after?: string
  afterAlt?: string
  srcSet?: string
  sourceNote?: string
}

export interface SampleGroup {
  label: string
  layout?: 'browser' | 'grid' | 'masonry' | 'phone' | 'calendar' | 'analytics'
  url?: string
  media?: Media[]
  deviceMedia?: Partial<Record<'Desktop' | 'Tablet' | 'Mobile', Media>>
}

export interface Project {
  id: string
  brand: string
  title: string
  role: string
  type: string
  categories: string[]
  overview: string
  challenge: string
  approach: string
  contributions: string[]
  tools: string[]
  groups: SampleGroup[]
  cover?: string
  outcome?: string
}

export const profile = {
  name: 'Shaira Mae S. Umayam',
  portrait: '/images/profile/shaira-umayam.webp',
  featuredRoles: ['E-commerce Specialist', 'Full Stack Developer', 'Graphic Designer', 'Social Media Manager'],
  cv: '',
  availability: 'Open to opportunities',
  intro: "I’m Shaira Mae S. Umayam, an IT professional with a background in Business Analytics. I build e-commerce sites, design interfaces, and create digital content.",
  about: [
    "I’m Shaira Mae S. Umayam, an Information Technology graduate specializing in Business Analytics. My work sits at the intersection of creativity, technology, and business strategy.",
    'From building responsive e-commerce websites and designing intuitive interfaces to developing digital campaigns and analyzing content performance, I enjoy turning ideas into practical, visually meaningful digital experiences.',
    'I believe good design should look beautiful, solve problems, communicate clearly, and create value for the people using it.',
  ],
  strengths: ['Creative problem-solving', 'Technical adaptability', 'User-centered thinking', 'Attention to detail', 'Data-informed decision-making', 'Clear communication'],
  education: {
    university: 'Batangas State University – The National Engineering University',
    campus: 'ARASOF-Nasugbu',
    degree: 'Bachelor of Science in Information Technology',
    major: 'Major in Business Analytics',
    honor: 'Cum Laude',
    date: 'July 2026',
  },
}

export const contact = {
  email: 'umayamshairamae.s@gmail.com',
  whatsapp: '+63 975 415 6983',
  linkedin: 'https://www.linkedin.com/in/shaira-umayam-872400327/',
}

export const services = [
  {
    title: 'Public Website Design',
    description: 'Clean landing pages and business websites with polished visuals and clear layout flow.',
    highlights: ['Landing pages', 'Portfolio sites', 'Business websites'],
  },
  {
    title: 'Mobile UI',
    description: 'Modern app screens designed to feel smooth, simple, and easy to use.',
    highlights: ['App screens', 'User-friendly flows', 'Responsive layouts'],
  },
  {
    title: 'Brand Kit',
    description: 'Visual identity systems with color direction, logos, and branded design assets.',
    highlights: ['Logo direction', 'Brand colors', 'Visual consistency'],
  },
  {
    title: 'Social Ads',
    description: 'Social media creatives for promos, campaigns, and branded content.',
    highlights: ['Promo graphics', 'Campaign visuals', 'Branded posts'],
  },
  {
    title: 'Short-form Video Editing',
    description: 'Reels and TikToks edited with tight pacing, captions, transitions, and sound that hold attention.',
    highlights: ['Reels and TikToks', 'Captions and transitions', 'CapCut'],
  },
  {
    title: 'Content Planning',
    description: 'A monthly calendar built around your offers, with educational, trend, story, and interactive posts to keep your feed consistent.',
    highlights: ['Content calendars', 'Content ideas', 'Hooks'],
  },
  {
    title: 'Social Media Management',
    description: 'Posts prepared, scheduled, and published across Instagram, TikTok, Facebook, and LinkedIn, with comments and DMs looked after.',
    highlights: ['Metricool', 'Meta Business Suite', 'Scheduling'],
  },
  {
    title: 'Social Media Graphics',
    description: 'On-brand promos, carousels, and testimonial posts designed in Canva and delivered as editable files.',
    highlights: ['Carousels', 'Promotional graphics', 'Editable Canva files'],
  },
  {
    title: 'E-commerce Developer',
    description: 'Online storefronts with customized layouts and product pages that help shoppers find what they need.',
    highlights: ['Shopify', 'WordPress', 'Square', 'Product pages'],
  },
  {
    title: 'Admin and Data Entry',
    description: 'Accurate, easy-to-find records, trackers, documents, and CRM updates.',
    highlights: ['Google Workspace', 'Excel', 'Record organization'],
  },
]

export const categories = ['All Projects', 'Websites', 'UI/UX', 'Social Media', 'Graphic Design', 'Video Content', 'System Development']

export const niches = [
  {
    title: 'Beauty, Skincare & Fragrance',
    description: 'Storefronts and social content that explain skincare products clearly and tell the story behind each fragrance.',
  },
  {
    title: 'Fashion & Online Retail',
    description: 'Online storefronts, product research, and fashion listings that make collections easier to browse and items easier to compare.',
  },
  {
    title: 'IT Services & Business Systems',
    description: 'Public websites and UI/UX design for ticketing, customer feedback, and academic research tools.',
  },
  {
    title: 'Lifestyle, Kindness & Community',
    description: 'Motivational posts and social content that highlight everyday kindness, acts of service, and people helping their communities.',
  },
]

function publicCaptures(folder: string, filename: string, page: string) {
  const capture = (device: string): Media => ({
    kind: 'image',
    src: `/images/projects/${folder}/${filename}-${device.toLowerCase()}.webp`,
    title: `${page} · ${device}`,
    alt: `${device} screenshot of the public ${page}`,
    sourceNote: 'Screenshot of the public website',
  })
  return { Desktop: capture('Desktop'), Tablet: capture('Tablet'), Mobile: capture('Mobile') }
}

export const projects: Project[] = [
  {
    id: 'house-of-brands', brand: 'House of Brands', title: 'Building a connected e-commerce experience',
    role: 'Shopify Developer & E-Commerce Virtual Assistant', type: 'Project-based client work', categories: ['Websites', 'UI/UX'],
    overview: 'Storefront and catalog work for House of Brands Skincare and Longevity Well Inc. across three platforms.',
    challenge: 'Give shoppers a clear way to browse skincare products across storefronts with different platform requirements.',
    approach: 'Adapted layouts and customizations to client preferences and business requirements, with attention to product discovery and responsive design.',
    contributions: ['Storefront layouts and custom sections', 'Product pages and catalog management', 'Responsive design across desktop and mobile'],
    tools: ['Shopify', 'WordPress', 'Square'],
    cover: '/images/projects/house-of-brands/wordpress-desktop.webp',
    groups: [
      { label: 'Shopify', url: 'https://shop.houseofbrandsc.com/', layout: 'browser', deviceMedia: publicCaptures('house-of-brands', 'shopify', 'House of Brands Shopify homepage') },
      { label: 'WordPress', url: 'https://houseofbrandsc.com/', layout: 'browser', deviceMedia: publicCaptures('house-of-brands', 'wordpress', 'House of Brands WordPress homepage') },
      { label: 'Square', url: 'https://houseofbrandsco.square.site/', layout: 'browser', deviceMedia: publicCaptures('house-of-brands', 'square', 'House of Brands Square homepage') },
    ],
  },
  {
    id: 'aeryve', brand: 'AERYVE', title: 'A refined digital storefront for activewear',
    role: 'Shopify Developer & E-Commerce Virtual Assistant', type: 'Project-based client work', categories: ['Websites', 'UI/UX'],
    overview: 'Shopify storefront customization for a fashion brand, covering the path from discovery to product detail.',
    challenge: 'Present collections and promotional content in a clear, coherent storefront across screen sizes.',
    approach: 'Customized the Shopify theme and adapted reusable sections for the homepage, collections and product pages.',
    contributions: ['Homepage and promotional sections', 'Collection and product detail layouts', 'Mobile responsiveness and theme development'],
    tools: ['Shopify', 'HTML', 'CSS', 'Liquid'],
    cover: '/images/projects/aeryve/aeryve-desktop.webp',
    groups: [
      { label: 'Homepage', url: 'https://aeryve.com/', layout: 'browser', deviceMedia: publicCaptures('aeryve', 'aeryve', 'AERYVE homepage') },
      { label: 'Collections', url: 'https://aeryve.com/collections', layout: 'browser', deviceMedia: publicCaptures('aeryve', 'aeryve-collection', 'AERYVE collections page') },
      { label: 'Product details', url: 'https://aeryve.com/products/womens-abstract-pattern-v-neck-knit-cardigan', layout: 'browser', deviceMedia: publicCaptures('aeryve', 'aeryve-product', 'AERYVE product detail page') },
      { label: 'Promotional sections', url: 'https://aeryve.com/', layout: 'grid', media: [
        publicCaptures('aeryve', 'aeryve-promotion', 'AERYVE promotional sections').Tablet,
        publicCaptures('aeryve', 'aeryve-promotion', 'AERYVE promotional sections').Mobile,
      ] },
    ],
  },
  {
    id: 'elnaris', brand: 'ELNARÍS Perfumes', title: 'A story in every scent',
    role: 'Social Media Manager', type: 'Brand project', categories: ['Social Media', 'Graphic Design', 'Video Content'],
    overview: 'Creative content and publishing for a fragrance brand across still, carousel and short-form formats.',
    challenge: 'Give individual scents a distinct story within a consistent social presence.',
    approach: 'Organized content around fragrance education, product storytelling and campaign messaging.',
    contributions: ['Social graphics and campaign creatives', 'Reels and educational carousels', 'Content calendars and performance review'],
    tools: [],
    groups: [{ label: 'Social media graphics', layout: 'grid' }, { label: 'Instagram grid', layout: 'grid' }, { label: 'Reels and short-form videos', layout: 'phone' }, { label: 'Educational carousels', layout: 'grid' }, { label: 'Campaign creatives', layout: 'masonry' }, { label: 'Content calendars', layout: 'calendar' }, { label: 'Performance analytics', layout: 'analytics' }],
  },
  {
    id: 'positive-nation', brand: 'Positive Nation Company', title: 'Designing consistent digital brand experiences',
    role: 'Social Media Manager & Graphic Designer', type: 'Employment', categories: ['Social Media', 'Graphic Design', 'Video Content'],
    overview: 'Graphic design and social content spanning promotions, publishing and brand collateral.',
    challenge: 'Keep the brand recognizable across a mix of print and digital formats.',
    approach: 'Developed marketing materials and reusable formats around the publishing calendar.',
    contributions: ['Marketing graphics and promotional materials', 'Social posts, templates and short-form content', 'Content calendars and print and digital collateral'],
    tools: [],
    groups: [{ label: 'Marketing graphics', layout: 'masonry' }, { label: 'Brand templates', layout: 'masonry' }, { label: 'Short-form content', layout: 'phone' }, { label: 'Publishing calendar', layout: 'calendar' }],
  },
  {
    id: 'zengit', brand: 'Zengit Company', title: 'Connecting content with audience strategy',
    role: 'Social Media Manager', type: 'Employment', categories: ['Social Media', 'Graphic Design'],
    overview: 'Content strategy and social media publishing for Facebook and Instagram.',
    challenge: 'Connect campaign ideas to a usable publishing plan and monitor how content performs.',
    approach: 'Organized campaigns by channel and used publishing calendars to keep content aligned with the plan.',
    contributions: ['Facebook and Instagram creatives', 'Campaign planning and content strategy', 'Publishing calendars and performance monitoring'],
    tools: ['Facebook', 'Instagram'],
    groups: [{ label: 'Social creatives', layout: 'grid' }, { label: 'Campaign planning', layout: 'calendar' }, { label: 'Performance monitoring', layout: 'analytics' }],
  },
  {
    id: 'scroll', brand: 'SCROLL', title: 'Reimagining academic research accessibility',
    role: 'Lead UI/UX Designer', type: 'Capstone project', categories: ['UI/UX', 'System Development'],
    overview: 'An Intelligent Integrated Thesis Repository and Journal Management System with Elasticsearch & Semantic AI.',
    challenge: 'Make academic research easier to find while giving repository and journal workflows a clear structure.',
    approach: 'Mapped the information architecture and user flows, then designed responsive screens and reusable interface components.',
    contributions: ['Dashboard and search interface', 'Information architecture, user flows and wireframes', 'Responsive screens, design system and interactive components'],
    tools: ['Figma', 'Wireframing', 'Prototyping', 'Elasticsearch'],
    groups: [{ label: 'Dashboard', layout: 'browser' }, { label: 'Search experience', layout: 'browser' }, { label: 'Mobile screens', layout: 'phone' }, { label: 'Flows and wireframes', layout: 'grid' }, { label: 'Design system', layout: 'grid' }],
  },
  {
    id: 'jdmt', brand: 'JDMT Information Technology Services', title: 'Digital systems built for everyday operations',
    role: 'Full Stack & Shopify Developer Intern', type: 'Internship', categories: ['Websites', 'UI/UX', 'System Development'],
    overview: 'Frontend and backend work covering internal operational systems and a public website.',
    challenge: 'Translate ticketing, customer feedback and website requirements into usable business workflows.',
    approach: 'Combined interface design and responsive frontend development with backend integration.',
    contributions: ['Ticketing system workflows', 'Responsive public website development', 'Customer feedback management interfaces and integration'],
    tools: [],
    cover: '/images/projects/jdmt/jdmt-desktop.webp',
    groups: [
      { label: 'Public Website', layout: 'browser', url: 'https://jdmt-itservices.com/', deviceMedia: publicCaptures('jdmt', 'jdmt', 'JDMT homepage') },
      { label: 'Ticketing System', layout: 'browser' },
      { label: 'Customer Feedback Management System', layout: 'browser' },
    ],
  },
]

export const technologies = {
  Development: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'React', 'Laravel', 'Tailwind CSS', 'Bootstrap', 'SQL', 'MySQL'],
  Design: ['Figma', 'Canva', 'Wireframing', 'Prototyping', 'Responsive Design'],
  'E-commerce': ['Shopify', 'WordPress', 'Square', 'Liquid'],
  'Marketing and analytics': ['Metricool', 'Meta Business Suite', 'Flodesk', 'Mailchimp'],
  'Development workflow': ['GitHub', 'Visual Studio Code', 'Railway'],
  'AI-assisted workflow': ['ChatGPT', 'Claude', 'Google Gemini', 'Canva AI'],
}

export const footerTools = Object.values(technologies).flat()

export const workflow = [
  ['We talk through what you need', 'You tell me what you’re working on, who it’s for, and where you could use help. We agree on what matters most.'],
  ['I put a plan together', 'I map out what I’ll make, in what order, and when you’ll see the first draft.'],
  ['I build and share progress', 'I share drafts or a working preview so you can give feedback early. Then I make the revisions and test the final version.'],
  ['I hand over the finished work', 'You get the finished files or site with clear notes on how to use or update it. We can discuss any follow-up improvements.'],
]

export const certificates: { title: string; issuer: string; date: string; description: string; media?: Media }[] = [
  { title: 'Philippine National IT Standards IT Passport Exam', issuer: 'Batangas State University', date: 'November 2025', description: 'Credential covering foundational IT concepts and professional practices.' },
  { title: 'Information Technology Specialist in Data Analytics', issuer: 'Batangas State University', date: 'May 2025', description: 'Credential focused on foundational data analytics concepts.' },
  { title: 'AI Fundamentals with IBM SkillsBuild', issuer: 'Batangas State University', date: 'December 2024', description: 'Coursework covering foundational artificial intelligence concepts.' },
]

export interface Testimonial {
  id: string
  role: string
  quote: string
  image?: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'shopify-wordpress',
    role: 'Shopify and WordPress Website Developer',
    quote: 'Youuuuuuu did it soooo nice!!',
    image: '/images/testimonials/shopify-wordpress.webp',
  },
  {
    id: 'graphic-design',
    role: 'Graphic Designer',
    quote: 'I love what yu did btw, very professional',
    image: '/images/testimonials/graphic-design.webp',
  },
  {
    id: 'product-listing',
    role: 'Product Research & Listing Specialist – Fashion E-commerce',
    quote: "Hey Shay!\nI've just had a look at the listings, and I think they look really good and professional! I especially like the additional poses you've created alongside the main product photos. They add some great variety to the listings. You've also done a great job keeping the background colour consistent.",
    image: '/images/testimonials/product-listing.webp',
  },
  {
    id: 'shopify-development',
    role: 'Shopify Website Developer',
    quote: 'Thank you Shaira kasi nagawa yung vision ko.\nKahit supplier pinuri set up ng store.',
    image: '/images/testimonials/shopify-development.webp',
  },
]

export const faqs = [
  ['What types of projects do you work on?', 'I work on website development, UI/UX design, e-commerce projects, digital content, graphic design, and social media-related projects. My approach depends on the needs and goals of each business.'],
  ['Which website platforms do you work with?', 'My experience includes Shopify, WordPress, and Square, as well as custom website development using modern web technologies.'],
  ['Can you work with an existing website?', 'Yes. I can assist with website updates, redesigns, theme customization, responsive layout improvements, content updates, and functionality enhancements depending on the existing setup.'],
  ['Do you work with international clients?', 'Yes. I’m based in the Philippines and have experience collaborating remotely. Working hours and communication schedules can be agreed upon before starting.'],
  ['What platforms do you manage?', 'Instagram, TikTok, Facebook and LinkedIn. I can plan, schedule and post, and keep an eye on comments and messages.'],
  ['Can you follow our existing brand guidelines?', 'Absolutely. I adapt my designs and deliverables to the client’s branding, audience, preferences, and business objectives.'],
  ['How do you determine your rates?', 'Pricing depends on the project scope, complexity, expected deliverables, and timeline. I prefer discussing the requirements first so I can provide a suitable quotation.'],
  ['Can you work with our existing tools and workflow?', 'Yes. I’m comfortable adapting to established tools, communication channels, and project management processes.'],
  ['How do we communicate during a project?', 'Communication can take place through email, WhatsApp, Slack, or other agreed platforms, with regular updates and clear progress tracking.'],
  ['Can we start with a paid test project?', 'Yes. A small paid test project can be arranged to determine whether my work and approach align with your expectations.'],
]

