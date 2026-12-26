import { useState } from 'react';
import LabShell from '../../components/LabShell';

// Rebuild of an event performance dashboard made for a conference client (Client 5 alias).
// The original joined live vFairs registration data, a JotForm post-event survey and
// manual session counts. This version runs on sample numbers shaped like the real event.

const TEAL = '#00897B';
const PINK = '#E0457B';

const SOURCES = [
  { name: 'vFairs', what: 'Registration & check-in', n: '800 registrants' },
  { name: 'JotForm', what: 'Post-event survey', n: '104 responses' },
  { name: 'Session counts', what: 'Room counts per session', n: '23 sessions' },
];

const KPIS = [
  { label: 'Registered', value: '800', sub: 'vFairs' },
  { label: 'Checked in', value: '612', sub: '76.5% check-in rate' },
  { label: 'No-shows', value: '188', sub: '23.5% of registrants' },
  { label: 'Survey responses', value: '104', sub: '17% of attendees' },
  { label: 'Avg satisfaction', value: '4.5', sub: 'out of 5' },
  { label: 'Peak attendance', value: '750', sub: 'Day 1 keynote' },
];

type Status = 'exceeded' | 'met' | 'near' | 'missed';
const CRITERIA: { name: string; actual: number; unit: string; target: string; perf: number; status: Status; weight: string }[] = [
  { name: 'Check-in rate', actual: 76.5, unit: '%', target: '≥ 75%', perf: 102, status: 'met', weight: 'High' },
  { name: 'Average satisfaction', actual: 4.5, unit: '/5', target: '≥ 4.2 · stretch 4.5', perf: 107, status: 'exceeded', weight: 'High' },
  { name: 'Plenary retention', actual: 98.7, unit: '%', target: '≥ 90%', perf: 110, status: 'exceeded', weight: 'Medium' },
  { name: 'Return intent', actual: 64, unit: '%', target: '≥ 60%', perf: 107, status: 'met', weight: 'Medium' },
  { name: 'Survey response rate', actual: 17, unit: '%', target: '≥ 20%', perf: 85, status: 'near', weight: 'Medium' },
  { name: 'Average breakout size', actual: 109, unit: '', target: '≥ 100', perf: 109, status: 'met', weight: 'Low' },
];
const STATUS_LABEL: Record<Status, string> = { exceeded: 'Exceeded', met: 'Met', near: 'Close', missed: 'Missed' };
const STATUS_ICON: Record<Status, string> = { exceeded: '▲', met: '✓', near: '–', missed: '✕' };

// Cohorts: no-show rate by how people registered (vFairs ticket type)
const COHORTS = [
  { name: 'Invited guests', registered: 220, noShow: 31 },
  { name: 'Paid registrants', registered: 580, noShow: 14 },
];

// Satisfaction, survey question 1–5
const SATISFACTION = [
  { score: 5, n: 61 },
  { score: 4, n: 33 },
  { score: 3, n: 7 },
  { score: 2, n: 2 },
  { score: 1, n: 1 },
];

const BLOCKS: { block: string; sessions: { title: string; count: number }[] }[] = [
  { block: 'Day 1 · Breakout 1', sessions: [{ title: 'Track A', count: 167 }, { title: 'Track B', count: 146 }, { title: 'Track C', count: 101 }, { title: 'Track D', count: 64 }] },
  { block: 'Day 1 · Breakout 2', sessions: [{ title: 'Track A', count: 143 }, { title: 'Track D', count: 107 }, { title: 'Track C', count: 72 }, { title: 'Track B', count: 59 }] },
  { block: 'Day 2 · Breakout 3', sessions: [{ title: 'Track B', count: 131 }, { title: 'Track A', count: 117 }] },
  { block: 'Day 2 · Breakout 4', sessions: [{ title: 'Track A', count: 147 }, { title: 'Track C', count: 54 }] },
];
const MAX_BREAKOUT = 180;

const SCORE = 91.4;

function ScoreRing({ value }: { value: number }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ed-ring" viewBox="0 0 132 132" role="img" aria-label={`Overall event score ${value}%`}>
      <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="10" />
      <circle
        cx="66"
        cy="66"
        r={r}
        fill="none"
        stroke="#ffffff"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${(value / 100) * c} ${c}`}
        transform="rotate(-90 66 66)"
      />
      <text x="66" y="64" textAnchor="middle" className="ed-ring__num">
        {value}
      </text>
      <text x="66" y="86" textAnchor="middle" className="ed-ring__unit">
        of 100
      </text>
    </svg>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return <span className="ed-tip" role="tooltip">{children}</span>;
}

export default function EventDashboard() {
  const [showTable, setShowTable] = useState(false);
  const surveyTotal = SATISFACTION.reduce((a, b) => a + b.n, 0);
  const satMax = Math.max(...SATISFACTION.map((s) => s.n));
  return (
    <LabShell slug="event-dashboard" back="/#reporting">
      <div className="ed">
        <header className="ed-top">
          <div>
            <p className="ed-eyebrow">Client 5 · Annual conference · Two days</p>
            <h2 className="ed-title">Event performance</h2>
            <ul className="ed-sources" aria-label="Data sources">
              {SOURCES.map((s) => (
                <li key={s.name}>
                  <b>{s.name}</b>
                  <span>
                    {s.what} · {s.n}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ed-score">
            <ScoreRing value={SCORE} />
            <div>
              <p className="ed-score__label">Overall event score</p>
              <p className="ed-score__rating">Strong</p>
              <p className="ed-score__note">Weighted across six success criteria: high counts three times, medium twice, low once.</p>
            </div>
          </div>
        </header>

        <ul className="ed-kpis">
          {KPIS.map((k) => (
            <li key={k.label} className="ed-kpi">
              <span className="ed-kpi__label">{k.label}</span>
              <span className="ed-kpi__value">{k.value}</span>
              <span className="ed-kpi__sub">{k.sub}</span>
            </li>
          ))}
        </ul>

        <section className="ed-panel ed-panel--wide" aria-labelledby="ed-crit">
          <h3 id="ed-crit" className="ed-panel__title">
            Success criteria
          </h3>
          <ul className="ed-crit">
            {CRITERIA.map((c) => (
              <li key={c.name} className={`ed-crit__row ed-crit__row--${c.status}`}>
                <div className="ed-crit__name">
                  <b>{c.name}</b>
                  <span>
                    Target {c.target} · {c.weight} priority
                  </span>
                </div>
                <div className="ed-crit__bar" aria-hidden="true">
                  <span style={{ width: `${Math.min(c.perf, 110) / 1.1}%` }} />
                  <i style={{ left: `${100 / 1.1}%` }} />
                </div>
                <span className="ed-crit__val">
                  {c.actual}
                  {c.unit}
                </span>
                <span className="ed-status">
                  <span aria-hidden="true">{STATUS_ICON[c.status]}</span> {STATUS_LABEL[c.status]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="ed-grid">
          <section className="ed-panel" aria-labelledby="ed-cohort">
            <h3 id="ed-cohort" className="ed-panel__title">
              No-shows by registration type
            </h3>
            <p className="ed-panel__note">vFairs ticket type joined to check-in records.</p>
            <ul className="ed-cohorts">
              {COHORTS.map((c, i) => (
                <li key={c.name} className="ed-cohort" tabIndex={0}>
                  <span className="ed-cohort__name">
                    <span className="ed-key" style={{ background: i ? PINK : TEAL }} aria-hidden="true" />
                    {c.name}
                  </span>
                  <span className="ed-cohort__track">
                    <span style={{ width: `${(c.noShow / 40) * 100}%`, background: i ? PINK : TEAL }} />
                  </span>
                  <span className="ed-cohort__val">{c.noShow}%</span>
                  <Tip>
                    {c.name}: {Math.round((c.registered * c.noShow) / 100)} of {c.registered} registered did not check in
                  </Tip>
                </li>
              ))}
            </ul>
            <p className="ed-callout">
              Invited guests no-showed at more than twice the rate of paid registrants, so the next invite list goes out with a
              confirmation step.
            </p>
          </section>

          <section className="ed-panel" aria-labelledby="ed-sat">
            <h3 id="ed-sat" className="ed-panel__title">
              Satisfaction
            </h3>
            <p className="ed-panel__note">JotForm survey, {surveyTotal} responses, 1 to 5.</p>
            <ul className="ed-sat" aria-label="Responses by score">
              {SATISFACTION.map((s) => (
                <li key={s.score} tabIndex={0}>
                  <span className="ed-sat__score">{s.score}</span>
                  <span className="ed-sat__track">
                    <span style={{ width: `${(s.n / satMax) * 100}%` }} />
                  </span>
                  <span className="ed-sat__n">{s.n}</span>
                  <Tip>
                    {s.n} people ({Math.round((s.n / surveyTotal) * 100)}%) rated it {s.score}
                  </Tip>
                </li>
              ))}
            </ul>
            <p className="ed-callout">90% rated the event a 4 or 5.</p>
          </section>
        </div>

        <section className="ed-panel ed-panel--wide" aria-labelledby="ed-sess">
          <div className="ed-panel__head">
            <div>
              <h3 id="ed-sess" className="ed-panel__title">
                Breakout attendance
              </h3>
              <p className="ed-panel__note">Room counts per session, grouped by time block. Plenaries held 740 to 750 all day.</p>
            </div>
            <button type="button" className="ed-toggle" aria-pressed={showTable} onClick={() => setShowTable((v) => !v)}>
              {showTable ? 'Show chart' : 'Show table'}
            </button>
          </div>
          {showTable ? (
            <table className="ed-table">
              <thead>
                <tr>
                  <th scope="col">Block</th>
                  <th scope="col">Session</th>
                  <th scope="col">Attendance</th>
                </tr>
              </thead>
              <tbody>
                {BLOCKS.flatMap((b) =>
                  b.sessions.map((s) => (
                    <tr key={b.block + s.title}>
                      <td>{b.block}</td>
                      <td>{s.title}</td>
                      <td>{s.count}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          ) : (
            <div className="ed-blocks">
              {BLOCKS.map((b, bi) => (
                <div key={b.block} className="ed-block">
                  <p className="ed-block__name">{b.block}</p>
                  <ul>
                    {b.sessions.map((s) => (
                      <li key={s.title} tabIndex={0}>
                        <span className="ed-block__label">{s.title}</span>
                        <span className="ed-block__track">
                          <span style={{ width: `${(s.count / MAX_BREAKOUT) * 100}%`, background: bi < 2 ? TEAL : PINK }} />
                        </span>
                        <span className="ed-block__n">{s.count}</span>
                        <Tip>
                          {b.block}, {s.title}: {s.count} people
                        </Tip>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="ed-legend">
                <span>
                  <span className="ed-key" style={{ background: TEAL }} aria-hidden="true" /> Day 1
                </span>
                <span>
                  <span className="ed-key" style={{ background: PINK }} aria-hidden="true" /> Day 2
                </span>
              </p>
            </div>
          )}
        </section>
      </div>
    </LabShell>
  );
}
