import {
  Introduction,
  Results,
  Experience,
  Expertise,
  Services,
  Packages,
  Contact,
} from '@/components/orbit/Scenes';
import { Payroll, Work, Independent } from '@/components/orbit/Projects';

import type { Project, RateCard } from '@/types';
import type { Catalog } from './useCatalog';

export function Content({ projects, pricing }: { projects: Catalog<Project[]>; pricing: Catalog<RateCard> }) {
  return (
    <main>
      <Introduction />
      <Results />
      <Payroll catalog={projects} />
      <Work catalog={projects} />
      <Experience />
      <Expertise />
      <Independent catalog={projects} />
      <Services />
      <Packages catalog={pricing} />
      <Contact />
    </main>
  );
}
