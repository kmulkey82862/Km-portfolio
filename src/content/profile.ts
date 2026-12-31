// Single source of truth for who Katelyn is. Edit here, not in components.

export const profile = {
  firstName: 'Katelyn',
  lastName: 'Mulkey',
  positioning: 'Digital Marketing & AI Enablement',
  // Résumé summary, verbatim.
  summary:
    'I’m a digital marketer with seven years of experience in SEO, paid media, content and email. At a New Orleans retailer, I grew Google Ads conversions 65% while cutting spend 37%. I also build cost-efficient AI workflows and custom tools that simplify daily operations.',
  email: 'contactkmulkey@gmail.com',
  location: 'New Orleans, LA',
  workStyle: 'Remote or hybrid',
  locationLong: 'New Orleans, Louisiana',
  // Drop the latest resume at public/Katelyn_Mulkey_Resume.pdf (see README).
  resumePath: '/Katelyn_Mulkey_Resume.pdf',
  linkedin: '', // add when ready
  webDeva: {
    name: 'Web Deva',
    blurb: 'My freelance studio: websites and interactive builds for artists, consultants, and small teams.',
    componentBank: 'https://webdevacomponents.netlify.app',
  },
} as const;

export const education = {
  degree: 'BS, Marketing',
  school: 'University of New Orleans',
  year: '2018',
  honors: ['Outstanding Marketing Senior'],
  certifications: [] as string[],
};

export const awards = [
  { org: 'US Social Media Awards', year: '2020', title: 'Best Strategic Use of Social Media' },
  { org: 'PRAL Flambeaux Awards', year: '2019', title: 'Outstanding Advertising Campaign' },
];
