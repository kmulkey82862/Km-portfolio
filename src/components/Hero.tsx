import { profile } from '../content/profile';
import FabricFolder, { FolderPeek } from './FabricFolder';
import type { Pattern } from './Swatch';

const g = (id: string) => `/media/gallery/${id}-600.webp`;

// One folder per section, in page order: clear fluted glass over a solid colour,
// holding a few real pieces from the section.
const FOLDERS: { pattern: Pattern; label: string; href: string; tint: string; color?: string; peeks: FolderPeek[] }[] = [
  {
    pattern: 'herringbone',
    label: 'Websites',
    href: '#websites',
    tint: '#f7f2ec',
    color: '#54203D',
    peeks: [{ src: '/media/site-web-deva-480.webp' }, { src: '/media/site-cdc-480.webp' }, { src: '/media/site-matt-chapin-480.webp' }],
  },
  {
    pattern: 'cabana',
    label: 'Social media',
    href: '#social',
    tint: '#f7f2ec',
    color: '#BFE3ED',
    peeks: [
      { src: g('1utvn3e8ZcF_LpyVljZMpTlGvFz8oE1U-') },
      { src: g('1isAUKSboqf7mWBb8aCoqfzuopII19MVL') },
      { src: g('km-trivial-matters-1') },
    ],
  },
  {
    pattern: 'plaid',
    label: 'Video',
    href: '#video',
    tint: '#f7f2ec',
    color: '#A9B23C',
    peeks: [
      { src: g('1EBwaLbO8IByk9QsyqK7JJ7MCkVhxN_9d') },
      { src: g('1u16f_YUVrpT0-Uh-RPqtogcTQxkLJK0_') },
      { src: g('1O0YAmxblaQ7hn21tdwYIRjEV4SRlAFpJ') },
    ],
  },
  {
    pattern: 'gingham',
    label: 'Reporting',
    href: '#reporting',
    tint: '#f7f2ec',
    color: '#D45A32',
    peeks: [{ src: g('fimcon-report-p01') }, { title: 'Weekly digest' }, { src: '/media/tool-dashboard-600.webp' }],
  },
  {
    pattern: 'ticking',
    label: 'AI tools',
    href: '#ai',
    tint: '#f7f2ec',
    color: '#242323',
    peeks: [{ title: 'Team AI rollout' }, { title: 'Inbox triage' }, { title: 'Logo resizer' }],
  },
  {
    pattern: 'linen',
    label: 'Résumé',
    href: '/resume',
    tint: '#f7f2ec',
    color: '#F6F0E5',
    peeks: [{ title: 'Experience' }, { title: 'Skills' }, { title: 'Education' }],
  },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__title">
        <p className="hero__kicker">
          <span className="hero__name">
            {profile.firstName} {profile.lastName}
          </span>
          <span className="hero__rule" aria-hidden="true" />
          <span className="hero__place">{profile.locationLong}</span>
        </p>
        <h1 className="hero__main">
          <span className="tint-hover">Digital Portfolio</span>
        </h1>
      </div>
      <nav className="hero__pins" aria-label="Sections">
        {FOLDERS.map((f, k) => (
          <FabricFolder key={f.pattern} {...f} className={`pin pin--${k + 1}`} />
        ))}
      </nav>
    </header>
  );
}
