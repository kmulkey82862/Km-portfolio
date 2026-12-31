// Résumé content, word for word from Katelyn's Dec 30, 2026 résumé (her Google Doc
// "Katelyn Mulkey | Résumé | December 30, 2026 (Revised)"). Don't paraphrase here.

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
    highlights: [
      'Led digital marketing for five conferences, building websites, writing copy and managing social campaigns.',
      'Defined the brand voice, messaging and visual direction for an inaugural conference.',
      'Managed email marketing in Brevo for all five events. The inaugural conference’s 30-email campaign achieved a 98.1% delivery rate and a 39.8% click-to-open rate.',
      'Led a 10-person team’s adoption of Claude, integrating Zoom, Google Workspace and monday.com to log client meeting notes, send personalized daily briefs and compile a weekly client digest.',
      'Created a searchable archive of emails with about 150 sponsor contacts to support a staff transition. Automated daily alerts showing which requests were open and who needed to respond.',
      'Connected Jotform, Stripe and monday.com to track sponsorship payments of $5,000 to $50,000 and automate card receipts, ACH invoices and reminders for unpaid balances.',
      'Built a tool that turns speaker headshots and session details into branded LinkedIn graphics. About 100 speakers used it, saving an estimated 20 to 30 hours of design work.',
      'Verified WordPress access against membership and event records, then updated user permissions.',
    ],
  },
  {
    id: 'smo',
    title: 'E-commerce & Digital Marketing',
    company: 'Sewing Machine Outlet',
    dates: 'Apr 2025 – Dec 2025',
    highlights: [
      'Used e-commerce research to guide SEO, social media and email marketing for a high-volume Shopify store.',
      'Audited site SEO, set up Google Analytics and optimized product listings on Shopify, Walmart and Amazon.',
      'Planned and optimized Facebook and Instagram campaigns, refining targeting for ads and boosted posts.',
      'Produced organic social content and developed email campaigns in Mailchimp.',
      'Helped reconcile customer records following the retailer’s migration to Shopify for online and in-store sales.',
    ],
  },
  {
    id: 'comeaux',
    title: 'Marketing Administrator & IT Administrator',
    company: 'Comeaux Furniture, Appliance & Mattress',
    dates: 'Feb 2024 – Mar 2025',
    highlights: [
      'Led digital marketing and served as the retailer’s sole in-house IT specialist.',
      'Launched Performance Max, removed underperforming keywords and refined audience targeting. In 2024, Google Ads conversions rose 65% year over year on 37% less spend. Cost per conversion dropped 62%.',
      'Cut quarterly inventory checks from 24 hours to under an hour. Built a Google Apps Script to match online listings to stock records and a dashboard in Google Sheets and Narrative BI to flag discrepancies.',
      'Managed all organic and paid social media, from campaign planning to optimization. Designed posts and Stories in Canva and wrote, filmed and edited original videos.',
      'Oversaw SEO and built a dedicated warranty site in Squarespace.',
    ],
  },
  {
    id: 'morgan',
    title: 'Digital Manager & Analytics Coordinator',
    company: 'Morgan & Co.',
    dates: 'Oct 2022 – Jul 2023',
    highlights: [
      'As the agency’s first SEO specialist, scoped and led client projects and established reporting standards.',
      'Rebuilt client dashboards in Looker Studio with Supermetrics, saving 4 to 5 hours per report.',
      'Co-managed Google Ads and Meta Ads for clients in healthcare, law, gaming and hospitality.',
    ],
  },
  {
    id: 'si-coord',
    title: 'Sales & Marketing Coordinator',
    company: 'Search Influence',
    dates: 'Dec 2021 – Oct 2022',
    highlights: [
      'Supported the Director of Sales by researching prospects, making cold calls and qualifying leads.',
      'Managed follow-up in HubSpot, booked sales meetings and tailored proposals using client campaign results.',
    ],
  },
  {
    id: 'cura',
    title: 'Director of Marketing & Brand Creative',
    company: 'Cura OS',
    dates: 'May 2021 – Oct 2021',
    highlights: [
      'Directed brand strategy and digital marketing for a software company serving home care providers.',
      'Defined the brand voice and wrote most of the copy as the site grew from one page to 12.',
      'Implemented Pipedrive CRM and trained the sales team to manage leads and track deals.',
    ],
  },
  {
    id: 'si-am',
    title: 'Account Manager & Coordinator',
    company: 'Search Influence',
    dates: 'Nov 2019 – Jun 2021',
    highlights: [
      'Managed monthly SEO and paid search budgets of $5,000 to $10,000 for clients in regulated industries.',
      'Grew inquiries for Palo Alto University 49% year over year to an average of 272 a month in Q2 and Q3 of 2020.',
      'Surpassed a plastic surgery practice’s 2020 inquiry goal by 57% as its revenue grew 35%.',
      'Automated lead handling and CRM updates in Zapier. Maintained 20 training modules and help articles.',
    ],
  },
  {
    id: 'si-ac',
    title: 'Account Coordinator',
    company: 'Search Influence',
    dates: 'Sep 2018 – Nov 2019',
    highlights: [
      'Coordinated digital campaigns for up to 20 direct clients and more than 50 white-label accounts.',
      'Interviewed stakeholders and co-wrote the RFP for New Orleans City Park’s website redesign.',
      'Led digital outreach for Vote Parks & Rec and wrote the submissions that earned the campaign two awards.',
    ],
  },
];

/** Freelance and side projects, one line each. */
export const freelance: string[] = [
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Digital marketing', items: ['Full-funnel campaign strategy', 'SEO, paid media & analytics', 'Social, email & copywriting', 'Conversion tracking in GA4'] },
  { group: 'AI & automation', items: ['AI enablement & adoption', 'Process & workflow automation', 'Systems & API integration', 'AI-assisted app development'] },
  { group: 'Web design', items: ['UI/UX design', 'WordPress, Squarespace, Wix', 'Shopify & e-commerce SEO', 'AI-assisted custom code'] },
];
