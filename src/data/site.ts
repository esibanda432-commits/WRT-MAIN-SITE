// All copy and links live here so they can be edited without touching layout.

// Where the floating Smart Hub chat button sends visitors. Replace with the live address of the Smart Hub site.
export const SMART_HUB_URL = 'https://esibanda432-commits-mbtw.bolt.host/';

export const company = {
  name: 'White Raven Tech',
  email: 'info@whiteraventech.com',
  consultationUrl: 'https://whiteraventech.com/schedule-consultation/',
  linkedin: 'https://linkedin.com/company/white-raven-technology',
  instagram: 'https://www.instagram.com/whiteraventechnology/',
  careersUrl: 'https://whiteraventech.com/#careers',
  partnersUrl: 'https://whiteraventech.com/affiliates/',
  siteUrl: 'https://whiteraventech.com/',
  locations: 'Florida, USA · Tartu, Estonia',
};

export type IconName =
  | 'aging' | 'disconnected' | 'manual' | 'risk'
  | 'factory' | 'truck' | 'hardhat' | 'code' | 'orgchart'
  | 'cube' | 'refresh' | 'link' | 'cog' | 'chip' | 'trend'
  | 'layers' | 'kanban' | 'qa' | 'chat' | 'compass' | 'funnel'
  | 'team' | 'database' | 'mail' | 'calendar';

export const photoUrl = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const issues: { icon: IconName; title: string; text: string; detail: string }[] = [
  { icon: 'aging', title: 'Aging systems', text: 'Still operational, harder to improve.', detail: 'Software that keeps the business running but slows every change.' },
  { icon: 'disconnected', title: 'Disconnected data', text: 'Tools that do not communicate.', detail: 'Information trapped in separate systems, re-keyed by hand.' },
  { icon: 'manual', title: 'Manual work', text: 'Workarounds that slow the team.', detail: 'Spreadsheets, email chains and repeat tasks that should run themselves.' },
  { icon: 'risk', title: 'Technical risk', text: 'Change becomes expensive or difficult.', detail: 'Fragile code and unclear ownership make every release a worry.' },
];

export const industries: { photo: string; slug: string; icon: IconName; title: string; text: string; tags: string[] }[] = [
  { photo: 'photo-1726731782158-fcf6822b6ca4', slug: 'industrial', icon: 'factory', title: 'Industrial operations', text: 'Plant, field and operational systems connected to the business around them.', tags: ['Operations', 'Reporting', 'Integration'] },
  { photo: 'photo-1590497008432-598f04441de8', slug: 'logistics', icon: 'truck', title: 'Logistics & supply chain', text: 'Visibility and coordination across vendors, shipments and moving parts.', tags: ['Tracking', 'Workflow', 'Data'] },
  { photo: 'photo-1599995903128-531fc7fb694b', slug: 'construction', icon: 'hardhat', title: 'Construction & infrastructure', text: 'Procurement, project and site workflows moved off spreadsheets and email chains.', tags: ['Procurement', 'Projects', 'Vendors'] },
  { photo: 'photo-1629904853893-c2c8981a1dc5', slug: 'software', icon: 'code', title: 'Software businesses', text: 'Product engineering, testing and delivery support from MVP to scale.', tags: ['Product', 'QA', 'Delivery'] },
  { photo: 'photo-1758691737568-a1572060ce5a', slug: 'business', icon: 'orgchart', title: 'Business operations', text: 'Automation and integration for the everyday work that runs the company.', tags: ['Automation', 'CRM', 'Process'] },
];

export const capabilities: { icon: IconName; title: string; text: string; services: string }[] = [
  { icon: 'cube', title: 'Build', text: 'New digital products and platforms, from first release to scale.', services: 'Product Development · Delivery Management' },
  { icon: 'refresh', title: 'Modernize', text: 'Move aging software forward without disrupting day-to-day operations.', services: 'Software Engineering · Technology Strategy' },
  { icon: 'link', title: 'Integrate', text: 'Connect the tools, data and workflows your teams already rely on.', services: 'Software Engineering · Ämblik CRM workflows' },
  { icon: 'cog', title: 'Automate', text: 'Replace repeat manual steps with dependable, monitored workflows.', services: 'AI Implementation & Automation' },
  { icon: 'chip', title: 'Apply AI', text: 'Task-focused AI assistants, deployed with appropriate controls.', services: 'AI Assistants · AI Implementation' },
  { icon: 'trend', title: 'Improve', text: 'Test, measure and refine so every release is stable and predictable.', services: 'Quality Assurance & Testing · Delivery' },
];

export interface Service {
  photo?: string; slug: string; n: string; icon: IconName; title: string; short: string; problem: string; bullets: string[];
}
export const services: Service[] = [
  { photo: 'photo-1590402494587-44b71d7772f6', slug: 'product-development', n: '01', icon: 'layers', title: 'Product Development', short: 'Digital product planning and delivery',
    problem: 'You have a product idea or an unfinished platform and need a team that can plan it, build it and carry it to market.',
    bullets: ['Discovery and product planning', 'MVP through to enterprise-grade platform', 'Market-fit consulting', 'Post-launch optimisation'] },
  { photo: 'photo-1677442135703-1787eea5ce01', slug: 'ai-implementation', n: '02', icon: 'cog', title: 'AI Implementation & Automation', short: 'Intelligent processes and connected workflows',
    problem: 'Valuable data sits in separate systems, and routine decisions still depend on manual effort.',
    bullets: ['Connecting fragmented data sources', 'Automating manual workflows', 'Governed, auditable AI components', 'Handover and monitoring'] },
  { photo: 'photo-1611224885990-ab7363d1f2a9', slug: 'project-delivery', n: '03', icon: 'kanban', title: 'Project & Delivery Management', short: 'Coordinated technical execution',
    problem: 'Projects drift because technical work, stakeholders and timelines are not managed by someone who understands software.',
    bullets: ['Agile, Scrum or tailored hybrid delivery', 'Experienced managers who understand software', 'Clear reporting on time and budget', 'Embedded or external teams'] },
  { photo: 'photo-1498050108023-c5249f4df085', slug: 'software-engineering', n: '04', icon: 'code', title: 'Software Engineering & Modernization', short: 'Build, connect and improve business software',
    problem: 'Existing systems still work but are costly to change, hard to connect and risky to touch.',
    bullets: ['Custom software built around your goals', 'Legacy system assessment and modernization', 'APIs and integrations', 'Maintainable, documented code'] },
  { photo: 'photo-1607799279861-4dd421887fb3', slug: 'quality-assurance', n: '05', icon: 'qa', title: 'Quality Assurance & Testing', short: 'Software reliability and release confidence',
    problem: 'Releases are stressful because there is no dependable way to know what has changed or broken.',
    bullets: ['Manual and automated testing', 'Regression and release testing', 'Security and stability checks', 'Ready-to-scale quality gates'] },
  { photo: 'photo-1680783954745-3249be59e527', slug: 'ai-assistants', n: '06', icon: 'chat', title: 'AI Assistants', short: 'Task-focused AI with appropriate controls',
    problem: 'You want practical AI help for customers or staff, without losing control of what it says and does.',
    bullets: ['Assistants scoped to defined tasks', 'Approved knowledge sources', 'Human hand-off and review points', 'Usage and quality monitoring'] },
  { photo: 'photo-1672380135241-c024f7fbfa13', slug: 'technology-strategy', n: '07', icon: 'compass', title: 'Technology Strategy & Consulting', short: 'Assessment, planning and technical direction',
    problem: 'You face a technology decision, such as refining a stack or preparing for funding, and need independent direction.',
    bullets: ['Technology and business assessment', 'Roadmaps and options analysis', 'Stack and architecture review', 'Investor and due-diligence readiness'] },
  { slug: 'amblik', n: '08', icon: 'funnel', title: 'Ämblik: Sales & Marketing', short: 'Prospecting, campaigns and CRM workflows',
    problem: 'Outreach, lead qualification and CRM follow-up happen in disconnected tools and depend on manual effort.',
    bullets: ['Prospecting and campaign management', 'Lead capture and qualification', 'CRM integration', 'Human sales decision at the end'] },
];

export const execution: { icon: IconName; title: string; text: string }[] = [
  { icon: 'funnel', title: 'Campaign & lead flow', text: 'From first outreach to a qualified conversation.' },
  { icon: 'database', title: 'CRM / integrations', text: 'Your systems sharing one source of truth.' },
  { icon: 'team', title: 'People & delivery', text: 'The right team, coordinated end to end.' },
];

export const nav = [
  { label: 'Services', section: 'services' },
  { label: 'Industries', section: 'who' },
  { label: 'Case Studies', href: '#/case-studies' },
  { label: 'Our Approach', section: 'approach' },
  { label: 'About', href: 'https://whiteraventech.com/', external: true },
  { label: 'Insights', href: 'https://whiteraventech.com/', external: true },
  { label: 'Contact', section: 'contact' },
] as { label: string; section?: string; href?: string; external?: boolean }[];
