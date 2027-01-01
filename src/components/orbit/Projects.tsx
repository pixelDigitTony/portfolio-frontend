import type { Project } from '@/types';
import { personalDemos } from '@/data/personalDemos';
import { getPayrollProject, projectFragment, projectsInfo } from '../horizon/data';
import type { Catalog } from './useCatalog';

type Props = { catalog: Catalog<Project[]> };

function httpUrl(value?: string) {
  if (!value) return;
  try {
    const { protocol, username, password } = new URL(value);
    return !username && !password && ['https:', 'http:'].includes(protocol) ? value : undefined;
  } catch {
    return undefined;
  }
}

function ProjectImage({ url, title }: { url: string; title: string }) {
  return (
    <img
      src={url}
      alt={title + ' project preview'}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.hidden = true;
      }}
    />
  );
}

function CaseContent({ project, demo }: { project: Project; demo?: (typeof personalDemos)[number] }) {
  const publicMedia = project.confidentiality !== 'private';
  const image = publicMedia ? demo?.preview ?? httpUrl(project.imageUrl) : undefined;
  const live = publicMedia && !demo ? httpUrl(project.liveUrl) : undefined;
  const source = publicMedia ? httpUrl(project.githubUrl) : undefined;

  return (
    <div className="body">
      {image && <ProjectImage key={image} url={image} title={project.title} />}
      <p>{project.description}</p>
      <dl>
        {project.role && (
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
        )}
        {project.problem && (
          <div>
            <dt>Problem</dt>
            <dd>{project.problem}</dd>
          </div>
        )}
        {project.solution && (
          <div>
            <dt>Approach</dt>
            <dd>{project.solution}</dd>
          </div>
        )}
        {!!project.impact?.length && (
          <div>
            <dt>Outcomes</dt>
            <dd>
              <ul>
                {project.impact.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        )}
        {!!project.architecture?.length && (
          <div>
            <dt>Architecture</dt>
            <dd>{project.architecture.join(' · ')}</dd>
          </div>
        )}
      </dl>
      {!!project.technologies?.length && <strong>{project.technologies.join(' · ')}</strong>}
      {(live || source) && (
        <div>
          {live && <a href={live}>Live project ↗</a>}
          {source && <a href={source}>Source code ↗</a>}
        </div>
      )}
    </div>
  );
}

function ProjectStatus({
  catalog: { state, retry },
  empty,
  children,
}: Props & { empty: boolean; children: string }) {
  if (state === 'ready' && !empty) return null;
  return (
    <p role="status" className="notice">
      {state === 'loading' ? (
        'Loading projects…'
      ) : state === 'unavailable' ? (
        <>
          Showing saved public summaries. <button onClick={retry}>Retry projects</button>
        </>
      ) : (
        children
      )}
    </p>
  );
}

function Diagram({ variant }: { variant?: string }) {
  const count = variant === 'tenant' ? 16 : variant === 'banking' ? 20 : variant === 'branches' ? 15 : 10;
  return (
    <svg className="art" viewBox="0 0 220 120" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        switch (variant) {
          case 'tenant':
            return (
              <ellipse key={i} cx="110" cy="60" rx="84" ry="35" transform={`rotate(${i * 6 - 45} 110 60)`} />
            );
          case 'banking':
            return (
              <path
                key={i}
                d={`M5 ${50 + 3 * i} C70 ${50 + 3 * i} 90 ${-30 + 7 * i} 130 ${30 + 3 * i} S200 ${50 - 3 * i} 215 ${10 + 3 * i}`}
              />
            );
          case 'branches':
            return (
              <rect
                key={i}
                x={26 + i * 5}
                y={10 + i * 1.9}
                width="96"
                height="69"
                rx="12"
                transform="skewX(-11)"
              />
            );
          default:
            return <circle key={i} cx={65 + i * 10} cy="60" r="43" />;
        }
      })}
    </svg>
  );
}

function Row({ project }: { project: Project }) {
  const info = projectsInfo[project.title];
  const firstLine = {
    tenant: 'Multi-Tenant Business',
    banking: 'Banking Microservice',
    branches: 'POS and ERP',
  }[info?.style];
  const result = info?.style === 'banking' ? '~30 → 5 min' : info?.result;
  const caption =
    info?.style === 'banking'
      ? 'ECS deployment'
      : info?.style === 'tenant'
        ? 'Employee records'
        : 'Branches supported';
  return (
    <details id={projectFragment(project)}>
      <summary>
        <Diagram variant={info?.style} />
        <h3>
          {firstLine ? (
            <>
              {firstLine}
              <br />
              {project.title.slice(firstLine.length).trim()}
            </>
          ) : (
            project.title
          )}
        </h3>
        <span>
          {result ? (
            <>
              <b>{result}</b>
              {caption}
            </>
          ) : (
            project.technologies?.slice(0, 3).join(' · ') || 'View project'
          )}
        </span>
        <i className="plus" />
      </summary>
      <CaseContent project={project} />
    </details>
  );
}

export function Payroll({ catalog }: Props) {
  const payroll = getPayrollProject(catalog.data);
  return (
    <section id="payroll-case" aria-labelledby="pay" data-title="Payroll" className="dark">
      <div className="wrap split">
        <div className="case">
          <p className="tag">Featured case study</p>
          <h2 id="pay">
            Payroll in
            <br />
            <em>half a day.</em>
          </h2>
          <p className="lede">
            I replaced per-employee query loops with batched breaklist generation, bulk shift scheduling, and
            automated reconciliation for HR teams managing <b>10,000–12,000 employee records</b> — cutting
            payroll and timekeeping from three business days to about half a day.
          </p>
          <ProjectStatus catalog={catalog} empty={!payroll}>
            No payroll case study is published.
          </ProjectStatus>
          {payroll && (
            <details key={payroll._id} id={projectFragment(payroll)}>
              <summary>
                Read case study <i className="plus" />
              </summary>
              <CaseContent project={payroll} />
            </details>
          )}
        </div>
        <div className="compare">
          <div className="clock" aria-hidden="true">
            <div className="guides"></div>
            <svg viewBox="0 0 600 600">
              {Array.from({ length: 60 }, (_, i) => (
                <path
                  key={i}
                  d={'M300 10v' + (i % 5 === 0 ? 18 : 8)}
                  transform={'rotate(' + i * 6 + ' 300 300)'}
                />
              ))}
            </svg>
            <div className="object" data-object="dial">
              <picture>
                <source media="(max-width: 760px)" srcSet="/orbit/s/dial33.webp" />
                <img loading="lazy" width="720" height="720" src="/orbit/l/dial33.webp" alt="" />
              </picture>
              <canvas aria-hidden="true" />
            </div>
            <div id="reading">
              <strong>~½</strong>
              <small>business day</small>
            </div>
          </div>
          <div className="choice" role="group" aria-label="Compare payroll time">
            <button data-value="0" aria-pressed="false">
              Before · 3 days
            </button>
            <button data-value="1" aria-pressed="true">
              After · ~½ day
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Work({ catalog }: Props) {
  const payroll = getPayrollProject(catalog.data);
  const projects = catalog.data.filter((p) => p.category === 'work' && p !== payroll);
  return (
    <section id="work-projects" aria-labelledby="work" data-title="Selected work">
      <div className="wrap">
        <h2 id="work">
          Selected work<span>.</span>
        </h2>
        <p hidden id="missing-project" className="notice" role="status">
          That case study isn’t available. Browse the current work below.
        </p>
        <ProjectStatus catalog={catalog} empty={!projects.length}>
          No additional work projects are published.
        </ProjectStatus>
        <div className="projects">
          {projects.map((p) => (
            <Row key={p._id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Independent({ catalog }: Props) {
  const projects = catalog.data.filter((p) => p.category === 'personal');
  const cms = projects.find((p) => p.title === 'Developer Portfolio and Project CMS');
  // The CMS can use a different case study title for the same live app.
  const demos = personalDemos.map((demo) => ({
    ...demo,
    study: projects.find(
      (p) =>
        p.liveUrl?.replace(/\/$/, '') === demo.liveUrl.replace(/\/$/, '') ||
        p.title === demo.title ||
        p.title === demo.studyTitle,
    ),
  }));
  const extra = projects.filter((p) => p !== cms && !demos.some((demo) => demo.study === p));
  return (
    <section id="personal-projects" aria-labelledby="personal" data-title="Personal projects" className="paper">
      <div className="wrap">
        <h2 id="personal">
          Personal projects<span>.</span>
        </h2>
        <div className="demos split">
          {demos.map(({ study, ...demo }) => (
            <article key={demo.id} id={'project-' + demo.id}>
              <img className="demo-art" src={'/orbit/' + demo.id + '.svg'} width="140" height="88" alt="" />
              <h3>{demo.title}</h3>
              <p>{demo.description}</p>
              <div className="demo-actions">
                {study?.confidentiality !== 'private' && (
                  <a className="text" href={httpUrl(study?.liveUrl) ?? demo.liveUrl}>
                    {demo.action}
                    <svg aria-hidden="true" className="ne">
                      <use href="#arr" />
                    </svg>
                  </a>
                )}
                {study && (
                  <details id={projectFragment(study)}>
                    <summary>
                      Case study <i className="plus" />
                    </summary>
                    <CaseContent project={study} demo={demo} />
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="wrap split cms">
        <div>
          <h3 id="cms">Portfolio CMS</h3>
          <p className="lede">
            I built this portfolio and its editor. One project record goes from a private draft to a public
            case study.
          </p>
          <ProjectStatus catalog={catalog} empty={!projects.length}>
            No additional case studies are published.
          </ProjectStatus>
          {cms && (
            <details key={cms._id} id={projectFragment(cms)}>
              <summary>
                View project <i className="plus" />
              </summary>
              <CaseContent project={cms} />
            </details>
          )}
        </div>
        <div className="edition">
          <div className="proof">
            <div className="proof-head">
              <svg aria-hidden="true">
                <use href="#mark" />
              </svg>
              <span id="stamp">Published</span>
            </div>
            <Diagram variant="banking" />
            <div>
              <h3>Banking Microservice Automation</h3>
              <p id="excerpt" aria-live="polite">
                ECS deployments went from about 30 minutes to five.
              </p>
            </div>
          </div>
          <div className="choice" role="group" aria-label="Illustrated publishing steps">
            <button aria-pressed="false">Draft</button>
            <button aria-pressed="false">Preview</button>
            <button aria-pressed="true">Published</button>
          </div>
        </div>
        {extra.length > 0 && (
          <div className="projects extra-projects">
            {extra.map((p) => (
              <Row key={p._id} project={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
