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
        heading: 'AI and systems',
        bullets: [
          'Connected Claude to Monday.com and the company server in Google Drive, which held every client file since the company began. It became the home base for client work: drafting deliverables, client emails and records, and keeping timelines and statuses current with full context, not just what someone pasted in.',
          'For a conference’s marketing timeline, it worked from last year’s timeline and Monday board, suggested additions, flagged what was waiting on the client, and drafted the client email, the Monday update and a branded Google Sheet. A scheduled task then matched each client email to its topic and updated the sheet and board, leaving a record for next year.',
          'Tested what Claude Team could do, then showed the 10-person staff and got them using it. Built automations that turn Zoom summaries into Monday.com project updates, saving an estimated 1.5 to 2.5 hours per person each week.',
        ],
      },
      {
        heading: 'Event tools',
        bullets: [
          'Built a free receipt tool in Google Apps Script after reimbursable receipts went unbilled. Snap a photo, check the text it pulls out, and it logs the expense by person and files the image in the client’s folder.',
          'Built a social media graphic generator for FIMCON speakers in an afternoon with Claude, rather than share a Canva template. A hidden page on the conference site held 100+ graphics loaded from the speaker list and sessions, kept current as the schedule changed. Speakers found their name, added a headshot and downloaded, with names resized to fit.',
          'Built the FIMCON, NAMPI and NAMD conference apps in vFairs’ app builder, including branded photo booth frames for FIMCON and NAMPI. FIMCON’s app reached 75.1% adoption, 1.5x the benchmark.',
          'Ran post-event surveys in Jotform, timed across a push notification, an in-app button, an evening email and a reminder. Wrote the outcome reports for steering committees, funders and staff, including a 39-page report from 9 data sources.',
        ],
      },
      {
        heading: 'Marketing',
        bullets: [
          'Designed FIMCON’s social media toolkit in Canva for its first year, with versions for attendees, sponsors and funders, and speakers: “I’m attending” graphics in 2 or 3 styles, optional captions and the official hashtag.',
          'Ran 30 Brevo campaigns at a 98.1% delivery rate and 39.8% click-to-open rate, more than 2x the industry average. One press release earned 559 media pickups, including AP News.',
          'Built the audience personas, funnel strategy and website for a chronic disease convention, and directed photography at 3 of 4 on-site conferences.',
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
          'Planned and wrote the store’s social posts. Created “Gotta Go,” a recurring clearance segment built on the “Gotta go to Comeaux” line from the store’s old commercials. Shot the photos, cut out the furniture for collage-style layouts and edited every video by hand.',
          'Ran all of the store’s Google Ads, at $2K to $15K a month. Moved campaigns to Performance Max, cut what wasn’t converting and rewrote ad copy. Conversions rose 65% year over year at 62% lower cost per conversion.',
          'Maintained the website and its SEO. When the store closed, built comeauxwarranty.com on Squarespace with the general manager, so customers could still find their furniture and appliance warranty information.',
        ],
      },
      {
        heading: 'Systems and IT',
        bullets: [
          'Wrote a Google Apps Script that compared the website’s listings with the inventory system’s report, hundreds of pages long, and flagged what to take down. Matching them by hand had taken my predecessor about a week. The script ran in about 30 seconds, and with QA the job took an afternoon.',
          'The store’s only in-house IT person, with no handoff notes. Dug through thousands of server files to fix problems, kept what I found in a reference binder and wrote a guide for the owners when the store closed. Ran staff support and the network, with an outside IT company for heavier work.',
          'Built dashboards and automated reporting in Narrative BI and Google Sheets, cutting quarterly inventory QA from 24 hours to under one.',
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
      'Set the KPIs and measurement plan for client work, and rebuilt client reporting in Looker Studio and Supermetrics, saving 4 to 5 hours per report.',
      'Co-managed paid media on Google Ads and Meta for healthcare (LCMC), gaming, legal and hospitality clients.',
      'Used ChatGPT and Kyber.ai to plan and produce branded video for clients, and looked for daily tasks the team could automate.',
    ],
  },
  {
    id: 'si-coord',
    title: 'Sales & Marketing Coordinator',
    company: 'Search Influence',
    dates: 'Dec 2021 – Oct 2022',
    location: 'Remote',
    highlights: [
      'Qualified inbound leads, set meetings for the sales executives and kept every lead and deal current in the CRM.',
      'Built proposals and presentations from client performance data, and pulled sales data for the team’s daily meetings.',
      'Set up lead nurture workflows in HubSpot, built landing pages and emails in HubSpot and Unbounce, and kept the company blog running.',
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
      'Led the brand from the start. The name was settled in my first days, and I set its voice, look, tone and positioning.',
      'Ran a 99designs logo project through review and approval, hired a freelance designer I knew, and produced the collateral: brochure, promotional materials, a branded stand-up display, mouse pads, notepads and water bottles.',
      'Worked closely with the agency that built the website, which grew from one landing page to twelve, and wrote most of its content.',
      'Set up Pipedrive as the base for lead generation and sales, and trained the sales team on it.',
      'Wrote the marketing plan (SWOT, buyer personas, competitive analysis, sales funnel and channels) and a Mailchimp drip campaign with conversion tracking.',
    ],
  },
  {
    id: 'si-am',
    title: 'Account Manager & Coordinator',
    company: 'Search Influence',
    dates: 'Nov 2019 – Jun 2021',
    location: 'New Orleans',
    highlights: [
      'Turned client goals into SEO and paid search strategy for finance, legal, medical and higher ed accounts at $5K to $10K a month, with the analytics in place to track and show results.',
      'Met with clients regularly, explained results in plain language and came ready for their questions and pushback.',
      'Palo Alto University: averaged 272 inquiries a month in Q2 and Q3 2020, 49% more than 2019 and above goal.',
      'Plastic surgery practice: raised marketing ROI to 873% in 2020, grew revenue 35% over 2019 and beat the patient inquiry goal by 57%.',
      'Trained in Lean. Wrote and kept up 20 training modules using Information Mapping, and built Zapier workflows for lead handling.',
    ],
  },
  {
    id: 'si-ac',
    title: 'Account Coordinator',
    company: 'Search Influence',
    dates: 'Sep 2018 – Nov 2019',
    location: 'New Orleans',
    highlights: [
      'Kept the tasks, deadlines and reporting schedules for up to 20 direct and 50+ white-label clients, so account managers could focus on strategy.',
      'Scoped work for the fulfillment teams clearly enough to leave little room for guessing, and took notes in client meetings.',
      'Ran Search Influence’s own blog: editorial calendar, up to 6 posts a month, guidelines and edits.',
      'New Orleans City Park: led stakeholder interviews, co-wrote the website RFP and coordinated the Vote Parks & Rec millage campaign, which passed and won two awards.',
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
