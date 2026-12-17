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
    groups: [
      {
        heading: 'AI and automation',
        bullets: [
          'Led the company’s move to Claude Team for a 10-person staff, and connected Monday.com, client files and shared docs to it as one knowledge base.',
          'Built automations that turn each Zoom summary into an updated project record in Monday.com, with task updates drafted for review. Estimated savings: 1.5 to 2.5 hours per person each week.',
          'Showed that one person was handling about 80% of the shared inbox, then replaced the inbox and the calls people didn’t need to be on with a weekly client digest.',
          'When a colleague left, set up twice-daily AI triage of her 40+ daily emails so nothing was dropped in the handoff.',
        ],
      },
      {
        heading: 'Tools and events',
        bullets: [
          'Built a speaker graphic generator tied to the agenda. About 100 speakers made their own graphics, saving an estimated 20 to 30 design hours.',
          'Built a logo resizer that put 150 sponsors’ logos into every size each conference needed.',
          'Set up a registration code system for 300 to 400 invitees and the conference apps. FIMCON’s app reached 75.1% adoption, 1.5x the benchmark.',
          'Ran post-event surveys and wrote the reports for steering committees, funders and staff, including a 39-page outcomes report built from 9 data sources.',
        ],
      },
      {
        heading: 'Marketing',
        bullets: [
          'Ran 30 Brevo campaigns at a 98.1% delivery rate and 39.8% click-to-open rate, more than 2x the industry average. One press release earned 559 media pickups, including AP News.',
          'Researched audience personas and built the funnel strategy and website for a chronic disease convention. Wrote FIMCON 2026 email and LinkedIn content.',
          'Made social media toolkits for attendees, speakers and sponsors, and directed photography at 3 of 4 on-site conferences.',
        ],
      },
    ],
  },
  {
    id: 'comeaux',
    title: 'Marketing Administrator & IT Administrator',
    company: 'Comeaux Furniture, Appliance & Mattress',
    dates: 'Feb 2024 – Jul 2025',
    location: 'Metairie',
    groups: [
      {
        heading: 'Marketing',
        bullets: [
          'Planned and wrote the store’s social media posts.',
          'Ran all of the store’s Google Ads, at $2K to $15K a month. Moved campaigns to Performance Max, cut what wasn’t converting and rewrote ad copy with AI help. Conversions rose 65% year over year at 62% lower cost per conversion.',
          'Maintained the website and handled SEO. After the store closed, built comeauxwarranty.com so customers could still get warranty help.',
          'Researched sponsorship opportunities and negotiated the contracts.',
        ],
      },
      {
        heading: 'Systems and IT',
        bullets: [
          'The store’s only in-house IT person. Handled staff tech support and IT issues in house, and brought in an outside IT company for heavier technical work.',
          'Ran the network (routers, switches, firewalls and wireless access points), and wrote the user guides, SOPs and troubleshooting docs.',
          'Built dashboards and automated reporting in Narrative BI and Google Sheets, cutting quarterly inventory QA from 24 hours to under one.',
          'Connected the store’s Myriad system to the website’s inventory.',
        ],
      },
    ],
  },
  {
    id: 'morgan',
    title: 'Digital Manager & Analytics Coordinator',
    company: 'Morgan & Co.',
    dates: 'Oct 2022 – Jul 2023',
    location: 'New Orleans',
    highlights: [
      'The agency’s first and only SEO specialist. Scoped every SEO project, set its deliverables and ran it through delivery.',
      'Set the KPIs and measurement plan for client work, and adjusted reporting when clients pushed back on results or contract terms.',
      'Rebuilt client reporting in Looker Studio and Supermetrics, saving 4 to 5 hours per report.',
      'Co-managed paid media on Google Ads and Meta for healthcare (LCMC), gaming, legal and hospitality clients: QA, KPI tracking and audience performance.',
      'Used ChatGPT and Kyber.ai to plan and produce branded video content for clients.',
      'Kept project timelines and tasks in Asana, and looked for daily tasks the team could automate.',
    ],
  },
  {
    id: 'si-coord',
    title: 'Sales & Marketing Coordinator',
    company: 'Search Influence',
    dates: 'Dec 2021 – Oct 2022',
    location: 'Remote',
    highlights: [
      'A dual sales and marketing role for the agency itself.',
      'Sales: qualified inbound leads, set meetings for the sales executives, did phone and email outreach to prospects, and kept every lead and deal current in the CRM.',
      'Pulled sales data for the team’s daily meetings, and built proposals and presentations from client performance data in Looker Studio and Supermetrics.',
      'Marketing: set up automated lead nurture workflows in HubSpot, built landing pages and emails in HubSpot and Unbounce, and helped the team beat its monthly lead goals.',
      'Kept running the company blog.',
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
      'Built the brand from scratch: logo, colors, brochures, retractable banners, event swag, business cards, presentation templates and email signatures. Briefed outside designers and vendors and checked all of their work.',
      'Rebuilt the website from one landing page to twelve pages of SEO-focused content.',
      'Wrote the marketing plan: SWOT, buyer personas, competitive analysis, sales funnel and channel plan.',
      'Researched sales CRMs, chose Pipedrive, rolled it out company-wide and trained the sales team on its automations and integrations.',
      'Planned a multi-phase Mailchimp drip campaign from persona research and industry benchmarks, and set up conversion tracking to report ROI by campaign.',
      'Made the content: social posts, emails, graphics, promo videos, web copy and blog posts.',
    ],
  },
  {
    id: 'si-am',
    title: 'Account Manager & Coordinator',
    company: 'Search Influence',
    dates: 'Nov 2019 – Jun 2021',
    location: 'New Orleans',
    highlights: [
      'Ran SEO and paid campaigns for finance, legal, medical and higher ed clients, with budgets of $5K to $10K a month per account.',
      'Palo Alto University: widened targeting, increased paid spend, improved on-site content and A/B tested messaging. Averaged 272 inquiries a month in Q2 and Q3 2020, 49% more than 2019 and above goal.',
      'Plastic surgery practice: raised marketing ROI to 873% in 2020, grew revenue 35% over 2019 and beat the patient inquiry goal by 57%.',
      'SEO work covered content, link building, internal linking, schema markup and local listings.',
      'Met with clients regularly on results, ad copy and creative.',
      'Wrote and kept up 20 training modules and knowledge-base articles using Information Mapping.',
      'Trained in Lean. Built Zapier workflows for lead handling and CRM integration.',
    ],
  },
  {
    id: 'si-ac',
    title: 'Account Coordinator',
    company: 'Search Influence',
    dates: 'Sep 2018 – Nov 2019',
    location: 'New Orleans',
    highlights: [
      'Kept CRM tasks, deadlines and timelines for assigned accounts, and was the go-between for account managers and the fulfillment teams.',
      'Updated monthly client reports and tracked each client’s budget as it was spent.',
      'Ran Search Influence’s own blog: built the editorial calendar from analytics, trends and sales priorities, managed up to 6 posts a month, set editorial guidelines and edited drafts.',
      'Led stakeholder interviews for New Orleans City Park, co-wrote its website RFP and helped evaluate vendor proposals.',
      'Coordinated the Vote Parks & Rec millage campaign, which passed: paid and Facebook ads, Unbounce landing pages, a Zapier yard-sign sign-up and reporting. Found and wrote the two award entries that won.',
    ],
  },
];

/** Freelance and side projects, one line each. */
export const freelance: string[] = [
  'Sewing Machine Outlet, 2025: made social posts, stories, promotional emails and email graphics for a local sewing machine retailer over a few months.',
  'Matt Chapin Music, 2025: designed and built mattchapinmusic.com for a New Orleans jazz guitarist and composer, plus show flyers.',
  'Dead Magnolia String Band, 2026: designing and building the band’s website, including an upcoming shows form.',
  'In Business funk band, 2019 to 2022: made content for the band’s social media.',
  'The 12 Days of Mardi Gras (Pelican Publishing), 2021: wrote the marketing plan for the children’s book, the last piece needed before it was published.',
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'AI', items: ['Claude (Team, Code, Cowork)', 'ChatGPT', 'Gemini', 'Google Apps Script'] },
  { group: 'Operations', items: ['Monday.com', 'Google Workspace', 'Notion', 'Jotform', 'Zapier', 'Pipedrive', 'Asana', 'Salesforce (basic)'] },
  { group: 'Marketing', items: ['Brevo', 'HubSpot', 'Mailchimp', 'Unbounce', 'Google Ads', 'Meta Ads', 'PR Newswire'] },
  { group: 'Analytics', items: ['GA4', 'Looker Studio', 'Supermetrics', 'Narrative BI'] },
  { group: 'Web', items: ['Claude Code', 'HTML/CSS', 'JavaScript', 'React', 'Next.js', 'Squarespace', 'Wix', 'WordPress', 'GitHub', 'Netlify'] },
  { group: 'Event tech', items: ['vFairs', 'Bravura', 'Whova', 'YourEvent', 'Bunny Stream'] },
];
