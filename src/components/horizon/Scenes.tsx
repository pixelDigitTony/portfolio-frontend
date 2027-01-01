import type { CSSProperties } from 'react';
import { resume } from '@/data/resume';
import wide from '@/assets/horizon-wide.webp';
import medium from '@/assets/horizon-medium.webp';
import phone from '@/assets/horizon-phone.webp';
import portrait from '@/assets/anthony-uy-portrait.jpg';
import { cue } from './motion';
import { formatOffer } from './data';
import type { RateCard } from '@/types';

export const roleMail = 'mailto:' + resume.email + '?subject=Full-time%20role%20inquiry';
export const quoteMail = 'mailto:' + resume.email + '?subject=Freelance%20project%20quote';

function Hole({ hero = false }: { hero?: boolean }) {
  return <picture className="eh-hole" {...(hero ? cue('plate', 260, 780) : {})}>
    <source media="(max-width: 650px)" srcSet={phone} />
    <img src={medium} srcSet={medium + ' 856w, ' + wide + ' 1440w'} sizes={hero ? '100vw' : '65vw'}
      alt="" width="1440" height="810" fetchPriority={hero ? 'high' : undefined} loading={hero ? 'eager' : 'lazy'}
      onError={(event) => { event.currentTarget.hidden = true; }} />
  </picture>;
}

function SplitName() {
  return <h1 className="eh-name">
    <span className="eh-sr">{resume.name}</span>
    <span className="eh-name-visible" aria-hidden="true">
      {['Anthony', 'Joshua T. Uy'].map((line) => <span className="eh-name-line" key={line}>
        <span className="eh-name-top" {...cue('left', 100, 620)}>{line}</span>
        <span className="eh-name-bottom" {...cue('right', 100, 620)}>{line}</span>
      </span>)}
    </span>
  </h1>;
}

export function Hero() {
  return <section id="hero" className="eh-scene eh-hero" data-scene data-scrub=".55">
    <Hole hero />
    <div className="eh-shell eh-hero-inner">
      <div className="eh-horizon" aria-hidden="true" {...cue('line', 0, 180)} />
      <SplitName />
      <p className="eh-hero-role" {...cue('rise', 440, 860)}>{resume.title}</p>
      <p className="eh-location" {...cue('rise', 540, 980)}>{resume.location} · Open to full-time roles and selected freelance projects</p>
      <div className="eh-actions">
        <a href="#payroll-case" className="eh-button eh-violet" {...cue('wipe', 720, 1180)}>Selected work <span aria-hidden="true">↘</span></a>
        <a href={resume.resumeUrl} className="eh-text-link" download {...cue('rise', 790, 1250)}>Résumé <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}

export function Highlights() {
  return <section id="profile" className="eh-scene eh-light eh-highlights" data-scene aria-labelledby="impact-heading">
    <div className="eh-sheet" {...cue('sheet', 0, 200)}>
      <div className="eh-shell eh-section">
        <h2 id="impact-heading" className="eh-heading">Application load time</h2>
        <div className="eh-impact">
          <div {...cue('rise', 640, 1050)}><p className="eh-90">90%</p><p className="eh-lede">Shorter load time via lazy loading, caching, and request deduplication</p></div>
          <dl className="eh-traces">
            <div><dt>Before</dt><dd>4.0 s</dd><div className="eh-track" aria-hidden="true"><span {...cue('line', 120, 480)} /></div></div>
            <div><dt>After</dt><dd>0.4 s</dd><div className="eh-track eh-track-after" aria-hidden="true">
              <span {...cue('shorten', 360, 840)} /><i {...cue('cursor', 360, 840)} />
            </div></div>
          </dl>
        </div>
        <ul className="eh-stats">
          {[
            ['10,000–12,000', 'Employee records supported'],
            ['30 → 5 min', 'Approximate ECS deployment time'],
            ['24+', 'Branches supported by POS and ERP'],
          ].map(([value, label], i) => <li key={label} {...cue('rise', 830 + i * 65, 1120 + i * 65)}>
            <strong>{value}</strong><span>{label}</span>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}

export function Payroll({ detail, children }: { detail?: string; children?: React.ReactNode }) {
  return <section id="payroll-case" className="eh-scene eh-payroll" data-scene data-scrub=".85" aria-labelledby="payroll-heading">
    <div className="eh-shell eh-section eh-payroll-layout">
      <header className="eh-payroll-header" {...cue('rise', 0, 200)}>
        <h2 className="eh-editorial" id="payroll-heading">Payroll &amp;<br />timekeeping</h2>
        <p className="eh-before">3 business days <span aria-hidden="true">↓</span></p>
      </header>
      <div aria-hidden="true" className="eh-payroll-stage">
        <Hole />
        <div className="eh-ruler">
          {Array.from({ length: 6 }, (_, index) => <div className="eh-slot" key={index}>
            {index === 0
              ? <span className="eh-slip eh-survivor" {...cue('rise', 120, 500)}>½</span>
              : <span className="eh-slip eh-slip-flight" {...cue('slip', 120 + index * 28, 750 + index * 40)}
                  style={{ '--stack': (-index * 32) + '%', '--flight': (4 - index) * 62 + '%', '--flight-end': (4 - index) * 88 + '%' } as CSSProperties}>½</span>}
          </div>)}
          <div className="eh-slip-lite" {...cue('slipLite', 120, 950)}>{Array.from({ length: 5 }, (_, index) => <span className="eh-slip" key={index}>½</span>)}</div>
        </div>
      </div>
      <div className="eh-payroll-result">
        <p className="eh-result" {...cue('outcome', 760, 1160)}>~½ day</p>
        <p className="eh-payroll-copy" {...cue('rise', 940, 1220)}>Payroll and timekeeping for <strong>10,000–12,000 employee records</strong> via batched breaklists, bulk scheduling, and automated reconciliation.</p>
        {detail && <a href={'#' + detail} className="eh-button eh-cyan" {...cue('wipe', 1110, 1350)}>Read case study <span aria-hidden="true">↘</span></a>}
      </div>
      {children}
    </div>
  </section>;
}

export function Experience() {
  const [current, java, php] = resume.experience;
  const film = [
    ['2021', 'BSIT / Ateneo de Davao'],
    ['2022', 'PHP / Apollo Lighting'],
    ['2022–23', 'Java / ChatChatABC'],
    ['2023–now', 'Full stack / Sparkle Star'],
  ];
  return <section id="experience" className="eh-scene eh-career" data-scene aria-labelledby="experience-heading">
    <div className="eh-shell eh-section">
      <h2 id="experience-heading" className="eh-heading" {...cue('down', 0, 220)}>Experience</h2>
      <div className="eh-film" aria-hidden="true" {...cue('film', 100, 700)}>
        {film.map(([year, title], index) => <div className={index === 3 ? 'eh-film-current' : undefined} key={year}>
          <strong>{year}</strong><span>{title}</span>
          {index === 3 && <span className="eh-registration" {...cue('outcome', 450, 920)} />}
        </div>)}
      </div>
      <div className="eh-career-current" {...cue('rise', 680, 1100)}>
        <h3 className="eh-editorial">{current.role}</h3>
        <p className="eh-location">{current.company} · {current.period}</p>
        <p>{current.highlights[0]}</p>
      </div>
      <div className="eh-career-list" {...cue('down', 900, 1320)}>
        {[current, java, php].map((item) => <details className="eh-disclosure" key={item.company}>
          <summary>{item === current ? 'More about Sparkle Star' : item.role + ' / ' + item.company}<span>{item.period}</span></summary>
          <ul>{(item === current ? item.highlights.slice(1) : item.highlights).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        </details>)}
        <details className="eh-disclosure" id="education">
          <summary>Education <span>2021</span></summary>
          <p>{resume.education.degree} · {resume.education.school}</p><p>Languages · {resume.languages.join(', ')}</p>
        </details>
      </div>
    </div>
  </section>;
}

const skillLayers = [
  { name: 'Interface', stack: 'React / TypeScript', style: 'interface', offset: '82px' },
  { name: 'Services', stack: 'Node.js / Spring Boot / Laravel', style: 'services', offset: '0px' },
  { name: 'Data', stack: 'MongoDB / SQL', style: 'data', offset: '-82px' },
];

export function Expertise() {
  return <section id="skills" className="eh-scene eh-skills eh-grid" data-scene aria-labelledby="skills-heading">
    <div className="eh-shell eh-section">
      <h2 id="skills-heading" className="eh-heading" {...cue('wipe', 0, 180)}>Technical expertise</h2>
      <ul className="eh-stack">
        {skillLayers.map((layer, index) => <li className={'eh-layer eh-layer-' + layer.style} key={layer.name}>
          <div className="eh-plane-motion" aria-hidden="true" {...cue('stack', 140, 760)} style={{ '--plane-y': layer.offset } as CSSProperties}><div className="eh-plane" /></div>
          <div className="eh-stack-text">
            <h3 {...cue('rise', 340 + index * 35, 810 + index * 35)}>{layer.name}</h3>
            <p {...cue('rise', 620 + index * 30, 1030 + index * 30)}>{layer.stack}</p>
          </div>
        </li>)}
      </ul>
      <details className="eh-disclosure" {...cue('down', 900, 1280)}>
        <summary>More expertise</summary>
        <div className="eh-skill-groups">{resume.skills.groups.map(({ label, items }) => <div key={label}>
          <h3>{label}</h3><ul className="eh-tags">{items.map(({ name, href }) => <li key={name}><a href={href}>{name}</a></li>)}</ul>
        </div>)}</div>
      </details>
    </div>
  </section>;
}

export function Services({ card, unavailable, retry }: { card: RateCard; unavailable: boolean; retry: () => void }) {
  const date = new Date(card.exchange.effectiveDate + 'T00:00:00Z');
  const formattedDate = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  return <section id="services" className="eh-scene eh-services" data-scene aria-labelledby="services-heading">
    <div className="eh-shell eh-section">
      <h2 id="services-heading" className="eh-heading" {...cue('rise', 0, 180)}>Work with me</h2>
      <div className="eh-paths">
        <div className="eh-path eh-employment">
          <div className="eh-arc-motion" {...cue('lens', 120, 720)} aria-hidden="true"><span /><span /><span /><span /></div>
          <h3 {...cue('rise', 250, 800)}>Full-time</h3>
          <p {...cue('rise', 400, 880)}>I’m open to full-stack roles building and improving business software.</p>
          <a className="eh-button eh-pink" href={roleMail} {...cue('wipe', 540, 930)}>Discuss a role <span aria-hidden="true">↗</span></a>
        </div>
        <div className="eh-path eh-freelance">
          <div className="eh-arc-motion" {...cue('lens', 120, 720)} aria-hidden="true"><span /><span /><span /><span /></div>
          <h3 {...cue('rise', 250, 810)}>Freelance</h3>
          <p {...cue('rise', 400, 890)}>Scoped engineering work and ongoing support for international clients.</p>
          <a className="eh-button eh-cyan" href="#pricing" {...cue('wipe', 550, 930)}>View packages <span aria-hidden="true">↘</span></a>
        </div>
      </div>
      <div id="pricing" className="eh-ledger eh-light" {...cue('down', 720, 1160)}>
        <h3>Freelance packages</h3>
        <ul>
          {card.offers.map((offer, index) => {
            const price = formatOffer(offer, card.exchange.phpPerUsd);
            return <li key={offer.id} {...cue('rise', Math.min(980 + index * 38, 1210), Math.min(1200 + index * 29, 1320))}>
              <div><h4>{offer.name}</h4><p>{offer.scope}</p></div>
              <div className="eh-price"><strong>{price.usd}</strong><span>{price.php}</span></div>
            </li>;
          })}
        </ul>
        <div className="eh-ledger-footer" {...cue('rise', 1110, 1350)}>
          <p>Quoted in USD. PHP estimates use ₱{card.exchange.phpPerUsd} per US$1 on <time dateTime={card.exchange.effectiveDate}>{formattedDate}</time>. <a href={card.exchange.sourceUrl}>{card.exchange.source}</a>.</p>
          <a href={quoteMail} className="eh-button eh-ink-button">Request a quote <span aria-hidden="true">↗</span></a>
        </div>
        {unavailable && <p className="eh-status" role="status">Showing the dated rate card. <button type="button" onClick={retry}>Retry pricing</button></p>}
      </div>
    </div>
  </section>;
}

export function Contact() {
  return <section id="contact" className="eh-scene eh-contact" data-scene aria-labelledby="contact-heading">
    <div className="eh-shell eh-section eh-contact-layout">
      <h2 id="contact-heading" className="eh-editorial" {...cue('rise', 0, 200)}>Contact</h2>
      <div className="eh-contact-photo">
        <img src={portrait} alt="Portrait of Anthony Joshua T. Uy" width="400" height="460" loading="lazy" />
        <span aria-hidden="true" className="eh-shadow" {...cue('eclipse', 160, 750)} />
      </div>
      <div className="eh-contact-copy">
        <p className="eh-contact-name" {...cue('rise', 420, 870)}>{resume.name}</p>
        <p className="eh-contact-role" {...cue('rise', 500, 900)}>{resume.title}</p>
        <a className="eh-email" href={'mailto:' + resume.email}>{resume.email}</a>
        <div className="eh-actions">
          <a className="eh-button eh-pink" href={roleMail} {...cue('wipe', 650, 940)}>Discuss a role <span aria-hidden="true">↗</span></a>
          <a className="eh-button eh-cyan" href={quoteMail} {...cue('wipe', 780, 1100)}>Request a quote <span aria-hidden="true">↗</span></a>
        </div>
        <ul className="eh-contact-links" {...cue('wipe', 930, 1320)}>
          <li><a href={resume.phoneHref}>Phone</a></li><li><a href={resume.linkedin}>LinkedIn</a></li>
          <li><a href={resume.github}>GitHub</a></li><li><a href={resume.resumeUrl} download>Résumé</a></li>
        </ul>
      </div>
    </div>
  </section>;
}

