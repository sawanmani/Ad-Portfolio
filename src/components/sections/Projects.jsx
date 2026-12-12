import { projects } from '../../data/content.js';
import Reveal from '../Reveal.jsx';
import SectionHead from '../SectionHead.jsx';
import TiltCard from '../ui/TiltCard.jsx';
import { ArrowUpRight, Sparkle } from '../ui/Icons.jsx';

const [lead, ...rest] = projects;

// Spotlight (newest build, full width) + compact grid for the archive.
// Content order lives in content.js; the numbering here is presentational only.
export default function Projects() {
  return (
    <section className="section" id="projects" aria-label="Projects">
      <div className="container">
        <SectionHead
          index="02"
          eyebrow="Projects"
          title="Selected"
          accent="work."
        />

        <Reveal className="pspot-cell">
          <TiltCard max={4} scale={1.008} glare perspective={1200}>
            <a
              className="pspot glass grad-border"
              href={lead.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="pspot__media tilt__pop">
                <img
                  src={lead.thumb}
                  alt={`${lead.title} preview`}
                  loading="eager"
                  decoding="async"
                />
                <span className="pspot__badge">
                  <Sparkle size={12} />
                  {lead.badge}
                </span>
              </div>

              <div className="pspot__body">
                <span className="pspot__tag">{lead.tag}</span>
                <h3 className="pspot__title">{lead.title}</h3>
                <p className="pspot__sub">{lead.subtitle}</p>
                <ul className="pspot__stack" aria-label="Tech stack">
                  {lead.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <span className="pspot__cta">
                  Open project
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </a>
          </TiltCard>
        </Reveal>

        <div className="projects__grid">
          {rest.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="pcard-cell">
              <TiltCard max={8} scale={1.02} glare>
                <a
                  className="pcard glass grad-border"
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="pcard__thumb tilt__pop">
                    <img
                      src={p.thumb}
                      alt={`${p.title} preview`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="pcard__open" aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <div className="pcard__head">
                    <span className="pcard__tag">{p.tag}</span>
                    <span className="pcard__num">
                      {String(i + 2).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="pcard__title">{p.title}</h3>
                  <p className="pcard__sub">{p.subtitle}</p>

                  <ul className="pcard__stack" aria-label="Tech stack">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
