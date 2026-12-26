import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import DigestPreview from '../components/DigestPreview';
import SourcesDiagram from '../components/SourcesDiagram';
import MediaFrame, { hasMedia } from '../components/MediaFrame';
import { WebDevaMark } from '../components/Bubbles';
import Swatch from '../components/Swatch';
import { aiEnablement, arbSites, ArchiveLink, freelanceSites, reporting, Site, ToolItem, tools } from '../content/projects';
import DriveGallery from '../components/DriveGallery';
import JaponicaRail from '../components/JaponicaRail';
import EmailCarousel from '../components/EmailCarousel';
import { usePageMeta } from '../lib/usePageMeta';
import { getMedia } from '../lib/media';

function ArchiveLinkItem({ link }: { link: ArchiveLink }) {
  return (
    <li>
      {link.to ? (
        <Link to={link.to}>{link.label} →</Link>
      ) : (
        <a href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label} ↗<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}

function WorkRows({ items }: { items: ToolItem[] }) {
  return (
    <ul className="archive">
      {items.map((t) => (
        <li key={t.id} className="archive__row reveal">
          <div className="archive__title">
            <h3>{t.title}</h3>
            <p className="muted">{t.org ? `${t.org} · ${t.year}` : t.year}</p>
          </div>
          <p className="archive__desc">{t.description}</p>
          <ul className="archive__links">
            {t.links.map((l) => (
              <ArchiveLinkItem key={l.label} link={l} />
            ))}
          </ul>
          {t.media && hasMedia(t.media) && <MediaFrame id={t.media} className="archive__shot" sizes="(max-width: 860px) 100vw, 60vw" />}
        </li>
      ))}
    </ul>
  );
}

function ToolCards({ items }: { items: ToolItem[] }) {
  return (
    <ul className="tcards">
      {items.map((t) => {
        const demo = t.links.find((l) => l.to);
        const img = (
          <img
            src={`/media/tool-${t.image}-600.webp`}
            srcSet={`/media/tool-${t.image}-600.webp 600w, /media/tool-${t.image}-1200.webp 1200w`}
            sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 30vw"
            alt=""
            loading="lazy"
            decoding="async"
          />
        );
        return (
          <li key={t.id} className="tcard reveal">
            {demo?.to ? (
              <Link to={demo.to} className={`tcard__media${t.image === 'archive' ? ' tcard__media--tall' : ''}`} aria-label={`${t.title}: ${demo.label}`}>
                {img}
              </Link>
            ) : (
              <div className={`tcard__media${t.image === 'archive' ? ' tcard__media--tall' : ''}`}>{img}</div>
            )}
            <div className="tcard__body">
              <h3>{t.title}</h3>
              <p>{t.teaser ?? t.description}</p>
              <ul className="tcard__links archive__links">
                {t.links.map((l) => (
                  <ArchiveLinkItem key={l.label} link={l} />
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function AiEnablement() {
  return (
    <section className="section" id="ai" aria-labelledby="ai-h">
      <div className="wrap">
        <Swatch
          id="ai-h"
          title="AI tools & automation"
          pattern="ticking"
          note="AI setup and automation for small businesses and teams: tools connected in ways that make sense, so the work takes fewer steps."
        />
        <div className="ai-intro reveal">
          <div>
            <p className="ai-intro__body">
              Before I set anything up, I look for where a team loses time: the report rebuilt by hand every week, the update
              that lives in one inbox but needs to be in three places, the five tabs opened to answer one question. Then I
              connect the tools the business already uses, add AI where it earns its place, and automate the steps nobody
              should be doing by hand. The result is a system that feels like one thing instead of a pile of apps.
            </p>
          </div>
          <ul className="ai-intro__points">
            <li>
              <b>Fewer clicks</b>
              <span>Every step that can come off someone's plate, does.</span>
            </li>
            <li>
              <b>Systems that talk to each other</b>
              <span>Information moves between tools on its own, not through copy and paste.</span>
            </li>
            <li>
              <b>Built for the people using it</b>
              <span>Set up to make sense to whoever opens it every day, not just to whoever built it.</span>
            </li>
          </ul>
        </div>
        <WorkRows items={aiEnablement} />
        <div className="archive__sub reveal" id="tools">
          <h3 className="h-card">Tools built in-house</h3>
          <p className="shead__note">Speaker graphics, logo resizing, and the session archive. Demos run on sample data.</p>
        </div>
        <ToolCards items={tools} />
      </div>
    </section>
  );
}

function SiteGrid({ items }: { items: Site[] }) {
  return (
    <ul className="sites">
      {items.map((s) => {
        const body = (
          <>
            {s.media && hasMedia(s.media) ? (
              <MediaFrame id={s.media} className="site__shot" sizes="(max-width: 760px) 100vw, 33vw" />
            ) : (
              <div className="site__shot site__shot--type" aria-hidden="true">
                <span>{s.name}</span>
              </div>
            )}
            <div className="site__meta">
              <span className="site__kind">
                {s.kind}
                {s.year && ` · ${s.year}`}
              </span>
              {s.status && <span className={`pill pill--${s.status}`}>{s.status === 'in-progress' ? 'In progress' : 'Live'}</span>}
            </div>
            <h3 className="site__name">{s.name}</h3>
            {s.platform && <p className="site__platform">{s.platform}</p>}
            <p className="site__blurb">{s.blurb}</p>
          </>
        );
        const local = getMedia(s.localPage);
        const href = local && 'src' in local ? local.src : s.url;
        return (
          <li key={s.name} className="site reveal">
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="site__link">
                {body}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Websites() {
  return (
    <section className="section" id="websites" aria-labelledby="websites-h">
      <div className="wrap">
        <Swatch
          id="websites-h"
          title="Websites"
          pattern="herringbone"
          note={
            <>
              AI-assisted web development: custom sites built with Claude, with my own UI/UX design, graphics, and motion work. When a
              client needs to run the site themselves, I build on platforms like Squarespace and WordPress, and I optimize existing
              sites on Wix. Below are
              event websites built in-house, sites built through <WebDevaMark />, my freelance studio, and in-house site work.
            </>
          }
        />
        <ArbSites />
        <h3 className="subhead reveal">Freelance · Web Deva</h3>
        <SiteGrid items={freelanceSites} />
        <DriveGallery groups={['comeaux-warranty', 'vermin-mother']} />
      </div>
    </section>
  );
}

function ArbSites() {
  return (
    <article className="arbsites reveal">
      <div className="arbsites__shots">
        {arbSites.media.filter(hasMedia).map((id) => (
          <MediaFrame key={id} id={id} className="arbsites__shot" sizes="(max-width: 860px) 100vw, 30vw" />
        ))}
      </div>
      <div className="arbsites__body">
        <p className="arbsites__org">{arbSites.org}</p>
        <h3 className="arbsites__title">{arbSites.title}</h3>
        <p className="arbsites__blurb">{arbSites.blurb}</p>
        <ul className="arbsites__list">
          {arbSites.sites.map((site) => (
            <li key={site.name} className="arbsite">
              <a href={site.url} target="_blank" rel="noopener noreferrer" className="arbtag">
                {site.name}
                {site.archived && <span className="arbtag__status">Archived build</span>}
                <span aria-hidden="true"> ↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <p className="arbsite__platform">{site.platform}</p>
              <p className="arbsite__blurb">{site.blurb}</p>
            </li>
          ))}
        </ul>
        <p className="arbsites__note">{arbSites.note}</p>
      </div>
    </article>
  );
}

function Social() {
  return (
    <section className="section" id="social" aria-labelledby="social-h">
      <div className="wrap">
        <Swatch
          id="social-h"
          title="Social media"
          pattern="cabana"
          note="Posts, stories, and campaign graphics for retail, music, and brand clients."
        />
        <DriveGallery groups={['comeaux-social', 'smo', 'music']} kind="image" />
      </div>
    </section>
  );
}

function Video() {
  return (
    <section className="section" id="video" aria-labelledby="video-h">
      <div className="wrap">
        <Swatch id="video-h" title="Video" pattern="plaid" note="Promo videos, stories, and reels, including AI-assisted video." />
        <DriveGallery groups={['comeaux-social', 'smo', 'music', 'depostrike']} kind="video" />
      </div>
    </section>
  );
}

function Email() {
  return (
    <section className="section" id="email" aria-labelledby="email-h">
      <div className="wrap">
        <Swatch id="email-h" title="Email" pattern="gingham" note="Conference emails built in-house, retail promo emails, and email banners and graphics from in-house roles." />
        <EmailCarousel set="arb" />
        <EmailCarousel set="smo" />
        <DriveGallery groups={['smo-email', 'comeaux-brand']} />
      </div>
    </section>
  );
}

function Design() {
  return (
    <section className="section" id="design" aria-labelledby="design-h">
      <div className="wrap">
        <Swatch id="design-h" title="Brand & design" pattern="linen" note="Brand identity, exhibition promo design, merch, infographics, and one-off pieces." />
        <div className="dgallery">
          <JaponicaRail />
        </div>
        <DriveGallery groups={['cura', 'hnoc', 'comeaux-infographics']} />
      </div>
    </section>
  );
}

function ReportFeature({ item }: { item: ToolItem }) {
  const demo = item.links.find((l) => l.to);
  return (
    <article className="rfeature reveal">
      {demo?.to && (
        <Link to={demo.to} className="rfeature__shot" aria-label={`${item.title}: ${demo.label}`}>
          <img
            src={`/media/tool-${item.image}-1200.webp`}
            srcSet={`/media/tool-${item.image}-600.webp 600w, /media/tool-${item.image}-1200.webp 1200w`}
            sizes="(max-width: 860px) 100vw, 58vw"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </Link>
      )}
      <div className="rfeature__body">
        <p className="muted">
          {item.org} · {item.year}
        </p>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <ul className="archive__links">
          {item.links.map((l) => (
            <ArchiveLinkItem key={l.label} link={l} />
          ))}
        </ul>
      </div>
    </article>
  );
}

function Reporting() {
  return (
    <section className="section" id="reporting" aria-labelledby="reporting-h">
      <div className="wrap">
        <Swatch
          id="reporting-h"
          title="Reporting & dashboards"
          pattern="gingham"
          note="Dashboards that combine several data sources, outcomes reports, and digests that write themselves."
        />
        {reporting.map((r) => (
          <ReportFeature key={r.id} item={r} />
        ))}
        <DriveGallery groups={['fimcon-report']} />
        <div className="archive__sub reveal" id="digests">
          <h3 className="h-card">What the automations send</h3>
          <p className="shead__note">Scheduled Claude tasks read the places work actually happens and condense them into three short briefs, each for one audience.</p>
        </div>
        <div className="reveal">
          <SourcesDiagram />
        </div>
        <div className="reveal">
          <DigestPreview />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta();
  return (
    <>
      <Hero />
      <Websites />
      <Social />
      <Video />
      <Email />
      <Design />
      <Reporting />
      <AiEnablement />
    </>
  );
}
