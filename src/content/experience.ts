// Résumé content, word for word from the final résumé (public/Katelyn_Mulkey_Resume.pdf,
// built from resume/resume.html). Keep the three in sync; don't paraphrase here.

export type Bullet = string | { text: string; sub: string[] };

export type Role = {
  id: string;
  title: string;
  company: string;
  dates: string;
  location?: string;
  note?: string;
  highlights?: Bullet[];
  /** Bullets under small headings, as on the ARB and Comeaux entries. */
  groups?: { heading: string; bullets: string[] }[];
};

export const experience: Role[] = [
  {
    id: 'arb',
    title: 'Integrated Systems & Marketing Operations',
    company: 'ARB Meetings & Events',
    dates: 'Jan 2026 – Oct 2026',
    location: 'New Orleans',
    highlights: [
      'Rolled out Claude Team to a 10-person staff and connected it to the company’s client files and Monday.com.',
      'Used Claude to draft client emails, marketing timelines and Monday.com updates from each client’s full history.',
      'Set up scheduled tasks that matched client emails to timeline topics and kept the client sheet and Monday board current.',
      'Built automations that turned Zoom summaries into Monday.com updates, saving an estimated 1.5 to 2.5 hours per person a week.',
      'Built a receipt logger in Google Apps Script so reimbursable expenses were logged by person and filed to the client’s folder.',
      'Built a self-serve page where 100+ FIMCON speakers made a branded LinkedIn graphic with their own headshot.',
      'Built the FIMCON, NAMPI and NAMD event apps in vFairs. FIMCON’s app reached 75.1% adoption, 1.5x the benchmark.',
      'Designed the FIMCON social media toolkit in Canva, with graphics and captions for attendees, sponsors and speakers.',
      'Ran 30 Brevo campaigns at a 39.8% click-to-open rate, over 2x the industry average. A press release earned 559 pickups, including AP News.',
      'Wrote post-event survey reports for steering committees and funders, including a 39-page report from 9 data sources.',
      'Built the audience personas, funnel strategy and website for a chronic disease convention.',
    ],
  },
  {
    id: 'comeaux',
    title: 'Marketing Administrator & IT Administrator',
    company: 'Comeaux Furniture, Appliance & Mattress',
    dates: 'Feb 2024 – Jul 2025',
    location: 'Metairie',
    highlights: [
      'Ran Google Ads at $2K to $15K a month. Conversions rose 65% year over year at 62% lower cost per conversion.',
      'Planned and wrote the store’s social posts, including “Gotta Go,” a recurring clearance video series. Shot and edited every video.',
      'Maintained the website and its SEO, and built comeauxwarranty.com on Squarespace when the store closed.',
      'Wrote a Google Apps Script that matched website listings to inventory, turning a week of manual checking into an afternoon.',
      'Served as the only in-house IT person, covering staff support and the network, with an outside firm for larger jobs.',
      'Started with no handoff notes. Documented the systems in a reference binder and wrote an IT guide for the owners at closing.',
      'Built dashboards in Narrative BI and Google Sheets that cut quarterly inventory QA from 24 hours to under one.',
    ],
  },
  {
    id: 'morgan',
    title: 'Digital Manager & Analytics Coordinator',
    company: 'Morgan & Co.',
    dates: 'Oct 2022 – Jul 2023',
    location: 'New Orleans',
    highlights: [
      'Was the agency’s first SEO specialist and ran every SEO project from scope through delivery.',
      'Set KPIs for client work and rebuilt reporting in Looker Studio and Supermetrics, saving 4 to 5 hours per report.',
      'Co-managed Google Ads and Meta campaigns for healthcare (LCMC), gaming, legal and hospitality clients.',
      'Planned and produced branded client video with ChatGPT and Kyber.ai.',
    ],
  },
  {
    id: 'si-coord',
    title: 'Sales & Marketing Coordinator',
    company: 'Search Influence',
    dates: 'Dec 2021 – Oct 2022',
    location: 'Remote',
    highlights: [
      'Qualified inbound leads, booked meetings for the sales team and kept every lead and deal current in the CRM.',
      'Built sales proposals and presentations from client performance data.',
      'Set up HubSpot lead nurture workflows and built landing pages and emails in HubSpot and Unbounce.',
      'Kept the company blog running.',
    ],
  },
  {
    id: 'cura',
    title: 'Director of Marketing & Brand Creative',
    company: 'Cura OS',
    note: 'Software for home and community-based care providers',
    dates: 'Jun 2021 – Oct 2021',
    location: 'Hammond and New Orleans',
    highlights: [
      'Led the Cura OS brand from the first week, setting its voice, look and positioning.',
      'Ran the 99designs logo project and produced all collateral, from brochures and a stand-up display to branded water bottles.',
      'Wrote most of the website copy, working with the agency that grew the site from one page to twelve.',
      'Set up Pipedrive for lead generation and sales, and trained the sales team on it.',
      'Wrote the marketing plan and a Mailchimp drip campaign with conversion tracking.',
    ],
  },
  {
    id: 'si-am',
    title: 'Account Manager & Coordinator',
    company: 'Search Influence',
    dates: 'Nov 2019 – Jun 2021',
    location: 'New Orleans',
    highlights: [
      'Managed SEO and paid search for finance, legal, medical and higher ed clients at $5K to $10K a month.',
      'Turned client goals into strategy, set up the analytics to track it and explained results in plain language.',
      'Palo Alto University: 272 inquiries a month in Q2 and Q3 2020, up 49% over 2019 and above goal.',
      'Plastic surgery practice: 873% marketing ROI in 2020, with revenue up 35% and inquiries 57% over goal.',
      'Trained in Lean. Wrote 20 training modules and built Zapier workflows for lead handling.',
    ],
  },
  {
    id: 'si-ac',
    title: 'Account Coordinator',
    company: 'Search Influence',
    dates: 'Sep 2018 – Nov 2019',
    location: 'New Orleans',
    highlights: [
      'Kept tasks, deadlines and reporting schedules for up to 20 direct and 50+ white-label clients.',
      'Scoped tasks for the fulfillment teams and took notes in client meetings for account managers.',
      'Ran the company blog: editorial calendar, up to 6 posts a month, guidelines and edits.',
      'New Orleans City Park: led stakeholder interviews, co-wrote the website RFP and coordinated the winning Vote Parks & Rec campaign.',
    ],
  },
];

/** Freelance and side projects, one line each. */
export const freelance: string[] = [
  'Sewing Machine Outlet, 2025: social posts, stories and promotional emails.',
  'Matt Chapin Music, 2025: designed and built mattchapinmusic.com, plus show flyers.',
  'Dead Magnolia String Band, 2026: the band’s website, with an upcoming shows form.',
  'In Business funk band, 2019 to 2022: social media content.',
  'The 12 Days of Mardi Gras (Pelican Publishing), 2021: marketing plan for the children’s book.',
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'AI', items: ['Claude (Team, Code, Cowork)', 'ChatGPT', 'Gemini', 'Google Apps Script'] },
  { group: 'Operations', items: ['Monday.com', 'Google Workspace', 'Notion', 'Jotform', 'Zapier', 'Pipedrive', 'Asana', 'Salesforce (basic)'] },
  { group: 'Marketing', items: ['Brevo', 'HubSpot', 'Mailchimp', 'Unbounce', 'Google Ads', 'Meta Ads', 'PR Newswire', 'Canva'] },
  { group: 'Analytics', items: ['GA4', 'Looker Studio', 'Supermetrics', 'Narrative BI'] },
  { group: 'Web', items: ['Claude Code', 'HTML/CSS', 'JavaScript', 'React', 'Next.js', 'Squarespace', 'Wix', 'WordPress', 'GitHub', 'Netlify'] },
  { group: 'Event tech', items: ['vFairs', 'Bravura', 'Whova', 'YourEvent', 'Bunny Stream'] },
];
