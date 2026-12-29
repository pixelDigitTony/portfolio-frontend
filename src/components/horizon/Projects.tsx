import type { CSSProperties } from 'react';
import type { Project } from '@/types';
import { projectFragment, projectsInfo } from './data';
import { cue } from './motion';

function httpUrl(value?: string) {
  if (!value) return;
  try {
    return ['https:', 'http:'].includes(new URL(value).protocol) ? value : undefined;
  } catch { return undefined; }
}

function ProjectImage({ url, title }: { url: string; title: string }) {
  return <img src={url} alt={title + ' project preview'} loading="lazy" className="eh-case-image"
    onError={(event) => { event.currentTarget.hidden = true; }} />;
}

export function CaseContent({ project }: { project: Project }) {
  const publicMedia = project.confidentiality !== 'private';
  const image = publicMedia ? httpUrl(project.imageUrl) : undefined;
  const live = publicMedia ? httpUrl(project.liveUrl) : undefined;
  const source = publicMedia ? httpUrl(project.githubUrl) : undefined;

  return <div className="eh-case-content">
    {image && <ProjectImage key={image} url={image} title={project.title} />}
    <p>{project.description}</p>
    <dl>
      {project.role && <div><dt>My role</dt><dd>{project.role}</dd></div>}
      {project.problem && <div><dt>Problem</dt><dd>{project.problem}</dd></div>}
      {project.solution && <div><dt>Approach</dt><dd>{project.solution}</dd></div>}
      {!!project.impact?.length && <div><dt>Outcomes</dt><dd><ul>{project.impact.map((item, index) => <li key={index}>{item}</li>)}</ul></dd></div>}
      {!!project.architecture?.length && <div><dt>Architecture</dt><dd>{project.architecture.join(' · ')}</dd></div>}
    </dl>
    {!!project.technologies?.length && <ul className="eh-tags" aria-label="Technologies">{project.technologies.map((item, index) => <li key={index}>{item}</li>)}</ul>}
    {(live || source) && <div className="eh-actions">{live && <a href={live}>Live project ↗</a>}{source && <a href={source}>Source code ↗</a>}</div>}
  </div>;
}

export function CaseDisclosure({ project, label }: { project: Project; label: string }) {
  return <details id={projectFragment(project)} className="eh-disclosure eh-case">
    <summary>{label}</summary><CaseContent project={project} />
  </details>;
}

function Diagram({ variant }: { variant: string }) {
  if (variant === 'tenant') {
    return <div className="eh-diagram eh-diagram-tenant" aria-hidden="true">
      <div>{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ '--arm': (i * 45) + 'deg' } as CSSProperties} />)}<b /></div>
    </div>;
  }
  if (variant === 'banking') {
    return <div className="eh-diagram eh-diagram-banking" aria-hidden="true"><i /><i /><i /></div>;
  }
  if (variant === 'branches') {
    return <div className="eh-diagram eh-diagram-branches" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>;
  }
  return <div className="eh-diagram eh-diagram-generic" aria-hidden="true"><span /><span /><span /></div>;
}

function Exposure({ project, index }: { project: Project; index: number }) {
  const position = Math.min(index % 3, 2);
  const info = projectsInfo[project.title];
  const stagger = position * 42;
  return <article className={'eh-exposure eh-exposure-' + (info?.style ?? 'generic')}
    style={{ '--exposure-x': ((1 - position) * 90) + '%', '--exposure-y': ((1 - position) * 60) + 'px' } as CSSProperties}
    {...cue('exposure', 120 + stagger, 556 + stagger)}>
    <div className="eh-perforations" aria-hidden="true" />
    <div className="eh-exposure-art" {...cue('wipe', 340 + stagger, 676 + stagger)}><Diagram variant={info?.style ?? 'generic'} /></div>
    <details id={projectFragment(project)} className="eh-project-detail">
      <summary>
        <h3 {...cue('rise', 520 + stagger, 900 + stagger)}>{project.title}</h3>
        {info
          ? <span className="eh-exposure-result" {...cue('rise', 610 + stagger, 956 + stagger)}><strong>{info.result}</strong><span>{info.label}</span></span>
          : <span className="eh-exposure-description">{project.description}</span>}
        <span className="eh-case-action" {...cue('wipe', 820 + stagger, 1216 + stagger)}><span>Read case study</span><b aria-hidden="true">+</b></span>
      </summary>
      <CaseContent project={project} />
    </details>
  </article>;
}

type ProjectState = 'loading' | 'ready' | 'unavailable';

export function Work({ projects, state, retry, missing }: { projects: Project[]; state: ProjectState; retry: () => void; missing: boolean }) {
  return <section id="work-projects" className="eh-scene eh-work eh-grid" data-scene aria-labelledby="work-heading">
    <div className="eh-shell eh-section">
      <h2 id="work-heading" className="eh-heading" tabIndex={-1} {...cue('wipe', 0, 220)}>Selected work</h2>
      {missing && <p className="eh-status" role="status">That case study isn’t available. Browse the current work below.</p>}
      {state === 'loading' && <p className="eh-status" role="status">Loading case studies…</p>}
      {state === 'unavailable' && <p className="eh-status" role="status">Showing selected public summaries. <button type="button" onClick={retry}>Retry projects</button></p>}
      {state === 'ready' && projects.length === 0 && <p className="eh-status">There are no additional published work case studies.</p>}
      <div className="eh-exposures">
        {projects.map((project, index) => <Exposure project={project} index={index} key={project._id} />)}
      </div>
    </div>
  </section>;
}

export function Personal({ projects, state }: { projects: Project[]; state: ProjectState }) {
  const cms = projects.find(({ title }) => title === 'Developer Portfolio and Project CMS');
  return <section id="personal-projects" className="eh-scene eh-personal" data-scene aria-labelledby="personal-heading">
    <div className="eh-shell eh-section">
      <div className="eh-proof-layout">
        <div>
          <h2 id="personal-heading" className="eh-heading" {...cue('left', 0, 200)}>Portfolio CMS</h2>
          <p className="eh-editorial eh-byline" {...cue('rise', 80, 310)}>Designed and built<br />by Anthony Uy.</p>
          <p className="eh-proof-copy" {...cue('rise', 920, 1260)}>A publishing panel for project records, previews, and published case studies.</p>
          {cms && <a className="eh-button eh-violet" href={'#' + projectFragment(cms)} {...cue('wipe', 980, 1300)}>View project <span aria-hidden="true">↘</span></a>}
        </div>
        <div className="eh-printer">
          <div className="eh-printer-slot" aria-hidden="true" />
          <div className="eh-proof" {...cue('down', 120, 650)}>
            <ol>
              <li {...cue('rise', 320, 600)}><span>Draft</span><strong>Project record</strong></li>
              <li {...cue('rise', 540, 820)}><span>Preview</span><strong>Case-study preview</strong></li>
              <li {...cue('rise', 660, 900)}><span>Release</span><strong>Ready for publication</strong></li>
            </ol>
            <strong className="eh-stamp" {...cue('stamp', 740, 1120)}>Published</strong>
          </div>
        </div>
      </div>
      {state === 'loading' && <p className="eh-status" role="status">Loading project details…</p>}
      {state === 'ready' && !projects.length && <p className="eh-status">There are no published independent case studies.</p>}
      {projects.map((project) => <CaseDisclosure key={project._id} project={project} label={project.title} />)}
    </div>
  </section>;
}

