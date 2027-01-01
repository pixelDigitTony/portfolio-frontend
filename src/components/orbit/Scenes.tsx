import { Fragment, type CSSProperties } from 'react';
import { resume } from '@/data/resume';
import portrait from '@/assets/anthony-uy-portrait.jpg';
import { formatOffer } from '../horizon/data';
import type { RateCard } from '@/types';
import type { Catalog } from './useCatalog';

const mail = 'mailto:' + resume.email;
const roleMail = mail + '?subject=Full-time%20role%20inquiry';
const quoteMail = mail + '?subject=Freelance%20project%20quote';

export function Introduction() {
  return (
    <section id="hero" aria-labelledby="name" data-title="Introduction" className="dark">
      <canvas className="starfield" aria-hidden="true"></canvas>
      <canvas className="gravity" aria-hidden="true" hidden></canvas>
      <span className="touch-tip" hidden>
        <svg aria-hidden="true">
          <use href="#cross" />
        </svg>
        Hold &amp; drag
      </span>
      <div className="wrap split">
        <div className="intro">
          <p className="status">
            <span></span>Open to full-time roles and freelance work
          </p>
          <h1 id="name">
            Anthony
            <br />
            Joshua T. Uy<span>.</span>
          </h1>
          <p className="role">{resume.title}</p>
          <p className="lede">
            I build the software teams use to run payroll, timekeeping, CRM workflows, and cloud deployments.
          </p>
          <div className="actions">
            <a className="btn" href="#payroll-case">
              Selected work{' '}
              <svg aria-hidden="true">
                <use href="#arr" />
              </svg>
            </a>
            <a className="text" href="#contact">
              Contact me{' '}
              <svg aria-hidden="true" className="ne">
                <use href="#arr" />
              </svg>
            </a>
          </div>
        </div>
        <div className="sculpture" aria-hidden="true">
          <div className="light-field">
            <div className="orbit-stage">
              <svg className="sky" viewBox="0 0 620 620" fill="none">
                <g stroke="currentColor" strokeWidth=".75">
                  <circle cx="310" cy="310" r="282" strokeDasharray="1 6" />
                  <circle cx="310" cy="310" r="262" opacity=".42" />
                  <ellipse cx="310" cy="310" rx="348" ry="114" transform="rotate(-27 310 310)" />
                  <ellipse
                    cx="310"
                    cy="310"
                    rx="316"
                    ry="190"
                    transform="rotate(61 310 310)"
                    strokeDasharray="3 6"
                  />
                </g>
                <circle cx="530" cy="134" r="6" fill="var(--pink)" />
                <use href="#cross" x="32" y="94" width="29" height="29" />
                <use href="#cross" x="524" y="509" width="42" height="42" />
              </svg>
              <div className="object" data-object="loop">
                <picture>
                  <source media="(max-width: 760px)" srcSet="/orbit/s/loop1.webp?v=7" />
                  <img
                    width="768"
                    height="768"
                    src="/orbit/l/loop1.webp?v=7"
                    alt=""
                    {...{ fetchpriority: 'high' }}
                  />
                </picture>
                <video muted loop playsInline disablePictureInPicture tabIndex={-1} preload="none"></video>
                <img className="backup" alt="" />
              </div>
              <svg className="near" viewBox="0 0 620 620">
                <g transform="rotate(-27 310 310)">
                  <path
                    d="M-38 310a348 114 0 0 0 696 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <circle cx="134" cy="408.3" r="7" fill="var(--cyan)" />
                  <circle cx="583" cy="380.7" r="3.8" fill="currentColor" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap location">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="5" ry="10" />
            <path d="M2 12h20" />
          </svg>
          Davao City, Philippines
        </span>
      </div>
    </section>
  );
}

export function Results() {
  return (
    <section id="profile" aria-labelledby="results" data-title="Results" className="paper">
      <div className="wrap">
        <h2 id="results">
          Less time waiting<span>.</span>
        </h2>
        <div className="speed">
          <div>
            <span>Before</span>
            <strong>
              4.0<span>s</span>
            </strong>
          </div>
          <div className="pulse" aria-hidden="true">
            {Array.from({ length: 50 }, (_, i) => (
              <i key={i} style={{ '--i': i } as CSSProperties} />
            ))}
          </div>
          <div>
            <span>After</span>
            <strong>
              0.4<span>s</span>
            </strong>
          </div>
        </div>
        <p className="result">
          <b>90% shorter</b> application load time via lazy loading, session caching, and request deduplication.
        </p>
        <dl className="metrics">
          <div>
            <dt>Employee records supported</dt>
            <dd>10,000–12,000</dd>
          </div>
          <div>
            <dt>Approx. ECS deployment time</dt>
            <dd>30 → 5 min</dd>
          </div>
          <div>
            <dt>POS and ERP branches</dt>
            <dd>24+</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Experience() {
  const { education, languages } = resume;
  return (
    <section id="experience" aria-labelledby="career" data-title="Experience" className="paper">
      <div className="wrap career">
        <div>
          <h2 id="career">
            Experience<span>.</span>
          </h2>
          <a className="text" href={resume.resumeUrl} download>
            Download résumé{' '}
            <svg aria-hidden="true" className="ne">
              <use href="#arr" />
            </svg>
          </a>
        </div>
        <div className="timeline">
          {resume.experience.map(({ period, company, role, highlights }) => (
            <details key={period}>
              <summary>
                <time>{period}</time>
                <span>
                  <strong>{role}</strong>
                  {company}
                </span>
                <i className="plus" />
              </summary>
              <ul>
                {highlights.map((s) => (
                  <li key={s}>{s.replace('—', ', ')}</li>
                ))}
              </ul>
            </details>
          ))}
          <details id="education">
            <summary>
              <time>{education.classYear.slice(-4)}</time>
              <span>
                <strong>BS in Information Technology</strong>
                {education.school}
              </span>
              <i className="plus"></i>
            </summary>
            <p>
              {education.degree}, {education.location}. Languages include {languages.slice(0, -1).join(', ')}{' '}
              and {languages[languages.length - 1]}.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="skills" aria-labelledby="stack" data-title="Expertise" className="dark">
      <div className="wrap stack">
        <div className="system" aria-hidden="true">
          <svg viewBox="0 0 460 460" fill="none">
            <circle cx="230" cy="230" r="212" stroke="currentColor" strokeDasharray="1 5" />
            <g>
              <ellipse cx="230" cy="230" rx="195" ry="80" />
              <circle cx="425" cy="230" r="10" />
            </g>
            <g>
              <ellipse cx="230" cy="230" rx="195" ry="80" />
              <circle cx="35" cy="230" r="10" />
            </g>
            <g>
              <ellipse cx="230" cy="230" rx="195" ry="80" />
              <circle cx="425" cy="230" r="10" />
            </g>
            <use href="#cross" x="201" y="201" width="58" height="58" />
          </svg>
        </div>
        <div className="tech">
          <h2 id="stack">
            My stack<span>.</span>
          </h2>
          <dl>
            <div>
              <dt>Interface</dt>
              <dd>React, TypeScript</dd>
            </div>
            <div>
              <dt>Services</dt>
              <dd>Node.js, Spring Boot, Laravel</dd>
            </div>
            <div>
              <dt>Data</dt>
              <dd>MongoDB, SQL</dd>
            </div>
            <div>
              <dt>AI workflow</dt>
              <dd>Grok Build (IDE), Antigravity or Codex (by AI Arena index &amp; token availability)</dd>
            </div>
          </dl>
          <details>
            <summary>
              All tools and technologies <i className="plus"></i>
            </summary>
            <div className="groups">
              {resume.skills.groups.map(({ label, items }) => (
                <div key={label}>
                  <b>{label}</b>
                  <p>
                    {items.map(({ name, href }, i) => (
                      <Fragment key={name}>
                        {i > 0 && ' · '}
                        <a href={href}>{name}</a>
                      </Fragment>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="service" data-title="Services" className="dark">
      <div className="wrap">
        <h2 id="service">
          Work with me<span>.</span>
        </h2>
        <svg className="routes" viewBox="0 0 1000 190" fill="none" aria-hidden="true">
          {['pink', 'cyan'].map((color, j) => (
            <g
              key={color}
              transform={j ? 'translate(1000) scale(-1 1)' : undefined}
              stroke={'var(--' + color + ')'}
            >
              {Array.from({ length: 13 }, (_, i) => (
                <path
                  key={i}
                  d={`M500 0 C500 ${125 + i * 5} ${242 + i * 4} ${60 + i * 5} ${210 + i * 7} 188`}
                />
              ))}
            </g>
          ))}
        </svg>
        <div className="paths">
          <div>
            <h3>Full-time</h3>
            <p>I’m open to full-stack roles building and improving business software.</p>
            <a className="btn" href={roleMail}>
              Discuss a role{' '}
              <svg aria-hidden="true" className="ne">
                <use href="#arr" />
              </svg>
            </a>
          </div>
          <div>
            <h3>Freelance</h3>
            <p>Bring me a slow workflow, a feature to ship or a system that needs ongoing support.</p>
            <a className="btn" href="#pricing">
              View packages{' '}
              <svg aria-hidden="true">
                <use href="#arr" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Packages({ catalog }: { catalog: Catalog<RateCard> }) {
  const {
    data: { offers, exchange },
    state,
    retry,
  } = catalog;
  const date = new Date(exchange.effectiveDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <section id="pricing" aria-labelledby="rates" data-title="Packages" className="paper">
      <div className="wrap">
        <div className="ledger-heading">
          <h2 id="rates">
            Freelance packages<span>.</span>
          </h2>
          <a className="btn" href={quoteMail}>
            Request a quote{' '}
            <svg aria-hidden="true" className="ne">
              <use href="#arr" />
            </svg>
          </a>
        </div>
        {state === 'unavailable' && (
          <p role="status" className="notice">
            Live prices unavailable. Showing the saved rate card.{' '}
            <button onClick={retry}>Retry pricing</button>
          </p>
        )}
        <ul className="rates" aria-busy={state === 'loading'}>
          {offers.map((offer) => {
            const price = formatOffer(offer, exchange.phpPerUsd);
            return (
              <li key={offer.id}>
                <div>
                  <h3>{offer.name}</h3>
                  <p>{offer.scope}</p>
                </div>
                <strong>{price.usd}</strong>
                <span>{'≈ ' + price.php}</span>
              </li>
            );
          })}
        </ul>
        <p className="rate-note">
          {state === 'loading' && 'Checking prices… '}
          {`Prices in USD. PHP estimates use ₱${exchange.phpPerUsd} per US$1 on ${date}. `}
          <a href={exchange.sourceUrl}>{exchange.source}</a>
        </p>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="hello" data-title="Contact" className="dark">
      <div className="wrap contact">
        <div className="portrait">
          <div className="rings" aria-hidden="true">
            <b></b>
            <b></b>
            <b></b>
            <svg aria-hidden="true">
              <use href="#cross" />
            </svg>
          </div>
          <img src={portrait} width="786" height="656" alt={resume.name} loading="lazy" />
        </div>
        <div>
          <p className="tag">Contact</p>
          <h2 id="hello">
            Let’s talk<span>.</span>
          </h2>
          <p className="who">
            {resume.name} <span>{resume.title}</span>
          </p>
          <a className="address" href={mail}>
            {resume.email}
          </a>
          <div className="actions">
            <a className="btn" href={roleMail}>
              Discuss a role{' '}
              <svg aria-hidden="true" className="ne">
                <use href="#arr" />
              </svg>
            </a>
            <a className="text" href={quoteMail}>
              Request a quote{' '}
              <svg aria-hidden="true" className="ne">
                <use href="#arr" />
              </svg>
            </a>
          </div>
          <div className="social">
            <a href={resume.phoneHref}>Phone</a>
            <a href={resume.linkedin}>LinkedIn</a>
            <a href={resume.github}>GitHub</a>
            <a href={resume.resumeUrl} download>
              Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
