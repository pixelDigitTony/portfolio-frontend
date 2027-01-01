import { resume } from '@/data/resume';

const links = [
  ['Work', 'payroll-case'],
  ['Experience', 'experience'],
  ['Personal projects', 'personal-projects'],
  ['Services', 'services'],
  ['Contact', 'contact'],
];
const chapters = [
  ['hero', 'Introduction'],
  ['profile', 'Results'],
  ['payroll-case', 'Payroll'],
  ['work-projects', 'Selected work'],
  ['experience', 'Experience'],
  ['skills', 'Expertise'],
  ['personal-projects', 'Personal projects'],
  ['services', 'Services'],
  ['pricing', 'Packages'],
  ['contact', 'Contact'],
];
function ResumeLink() {
  return (
    <a className="resume" href={resume.resumeUrl} download>
      Résumé{' '}
      <svg aria-hidden="true" className="ne">
        <use href="#arr" />
      </svg>
    </a>
  );
}
export function Header() {
  return (
    <>
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' }}
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter
            id="tumble-alpha"
            x="0"
            y="0"
            width="100%"
            height="100%"
            primitiveUnits="objectBoundingBox"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 0 0 0 0" />
            <feOffset dx="-.5" dy="0" result="silhouette" />
            <feComposite in="SourceGraphic" in2="silhouette" operator="in" />
          </filter>
          <filter id="light-bend" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feFlood floodColor="#808080" result="straight" />
            <feImage preserveAspectRatio="none" result="offsets" />
            <feMerge result="field">
              <feMergeNode in="straight" />
              <feMergeNode in="offsets" />
            </feMerge>
            <feDisplacementMap
              in="SourceGraphic"
              in2="field"
              xChannelSelector="R"
              yChannelSelector="G"
              scale="0"
            />
          </filter>
          <symbol id="arr" viewBox="0 0 24 24">
            <path
              d="M3 12H21M13 4l8 8-8 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="cross" viewBox="0 0 40 40">
            <path d="M20 0Q21 19 40 20Q21 21 20 40Q19 21 0 20Q19 19 20 0" fill="currentColor" />
          </symbol>
          <symbol id="mark" viewBox="0 0 48 48">
            <g fill="none" stroke="currentColor" strokeWidth="3.2" transform="rotate(-32 24 24)">
              <ellipse cx="24" cy="24" rx="22" ry="9" />
              <ellipse cx="24" cy="24" rx="13" ry="21" />
            </g>
            <circle cx="41" cy="10" r="4" fill="var(--cyan)" />
          </symbol>
        </defs>
      </svg>
      <a href="#hero" className="skip">
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          <a className="wordmark" href="#hero" aria-label="Anthony Uy home">
            <svg aria-hidden="true">
              <use href="#mark" />
            </svg>
            AJ<span>.</span>UY
          </a>
          <button id="menu" aria-controls="links" aria-expanded="false">
            Menu <i className="plus"></i>
          </button>
          <nav id="links" aria-label="Portfolio">
            {links.map(([name, id]) => (
              <a key={id} href={'#' + id}>
                {name}
              </a>
            ))}
            <ResumeLink />
          </nav>
          <div className="tools">
            <button id="motion" aria-label="Reduce motion" aria-pressed="false">
              <i></i>Motion <span>on</span>
            </button>
            <ResumeLink />
          </div>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer aria-label="Section controls">
      <div className="wrap bar">
        <button id="pick" aria-expanded="false" aria-controls="chapters">
          <svg viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5" fill="none">
            <path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z" />
          </svg>
          <span>Introduction</span>
        </button>
        <nav id="chapters" aria-label="Go to section" hidden>
          {chapters.map(([id, title]) => (
            <a key={id} href={'#' + id}>
              {title}
            </a>
          ))}
        </nav>
        <div className="progress" aria-hidden="true">
          {chapters.map(([id]) => (
            <i key={id} />
          ))}
        </div>
        <div className="buttons">
          <button id="replay" aria-label="Replay current movement" title="Replay movement">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 10a8.5 8.5 0 1 1 2 8 M4 3v7h7" />
            </svg>
            <span>Replay</span>
          </button>
          <button id="prev" aria-label="Previous section" title="Previous">
            <svg aria-hidden="true">
              <use href="#arr" />
            </svg>
          </button>
          <button id="next" aria-label="Next section" title="Next">
            <svg aria-hidden="true">
              <use href="#arr" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
