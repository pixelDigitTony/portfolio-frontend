import type { PriceOffer, Project, RateCard } from '@/types';
import initialRateCard from '@/data/rate-card.json';

export const fallbackRateCard = initialRateCard as RateCard;

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0 });
const php = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0, minimumFractionDigits: 0 });

export function formatOffer(offer: PriceOffer, rate: string) {
  const [units, fraction = ''] = rate.split('.');
  const divisor = 100n * 10n ** BigInt(fraction.length);
  const numerator = BigInt(offer.usdCents) * BigInt(units + fraction);
  const estimatedPesos = (numerator + divisor / 2n) / divisor;
  const prefix = offer.basis === 'starting' ? 'From ' : '';
  const period = offer.basis === 'monthly' ? '/month' : offer.basis === 'hourly' ? '/hour' : '';
  return {
    usd: prefix + usd.format(offer.usdCents / 100) + (offer.basis === 'fixed' ? ' fixed' : period),
    php: prefix + php.format(estimatedPesos) + period,
  };
}

export const projectsInfo: Record<string, { result: string; label: string; style: string }> = {
  'Multi-Tenant Business Operating Platform': { result: '10k–12k', label: 'employee records', style: 'tenant' },
  'Banking Microservice Automation': { result: '30 → 5 min', label: 'ECS deployment time', style: 'banking' },
  'POS and ERP Web Modules': { result: '24+', label: 'branches supported', style: 'branches' },
};

const fallbackBase = {
  status: 'published',
  category: 'work',
  featured: false,
  impact: [],
  architecture: [],
  technologies: [],
  confidentiality: 'redacted',
} as const satisfies Partial<Project>;

export const fallbackProjects: Project[] = [
  {
    ...fallbackBase, _id: 'public-tenant-platform', order: 1, featured: true,
    title: 'Multi-Tenant Business Operating Platform',
    description: 'A shared multi-tenant SaaS platform for workforce operations, CRM pipelines, and client-specific workflows.',
    role: 'Full Stack Developer across architecture, optimization, and weekly production releases.',
    problem: 'Client organizations needed custom approval workflows, store-level policies, and isolated applicant pipelines without maintaining separate forks of the codebase.',
    solution: 'Refactored 10+ features across two apps for configurable approval flows, store overrides, and route feature flags; migrated two CRA/CRACO frontends to Vite and added lazy loading, session caching, and request deduplication.',
    impact: [
      'Managed 10,000–12,000 employee records across 6–10 companies in a shared codebase.',
      'Cut production build time from 10 minutes to 2 minutes and app load time by 90% (4.0 to 0.4 seconds).',
      'Reduced recurring production incidents from nearly daily to about once a month with validation, guards, and Vitest/Jest/Playwright tests.',
    ],
    architecture: ['React + Vite client', 'Express API', 'Tenant feature flags', 'MongoDB'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Vite'],
  },
  {
    ...fallbackBase, _id: 'public-payroll', order: 2, featured: true,
    title: 'Timekeeping and Payroll Workflow System',
    description: 'Attendance tracking, breaklist generation, shift scheduling, and payroll preparation for HR teams.',
    role: 'Owned timekeeping/payroll workflows, query batching, and allowance computation.',
    problem: 'Per-employee/per-date breaklist query loops, sequential shift scheduling, and manual overtime, holiday, and allowance checks stretched cutoff processing to three business days.',
    solution: 'Built batched breaklist generation ($in/.lean() lookups), single-request bulk shift scheduling (bulkWrite), automated overtime/holiday/remark reconciliation, and hierarchical Group/Store/Personnel allowance rules.',
    impact: [
      'Cut payroll and timekeeping processing from three business days to about half a day.',
      'Cut a critical API operation from 8 to 2 seconds using batched MongoDB queries and compound indexes.',
    ],
    architecture: ['React workflows', 'Node.js batch APIs', 'MongoDB bulkWrite & indexes', 'Hierarchical allowance rules'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    ...fallbackBase, _id: 'public-banking', order: 3,
    title: 'Banking Microservice Automation',
    description: 'An internal deployment and monitoring interface for AWS ECS services and Spring Boot APIs.',
    role: 'Java developer responsible for backend services, deployment tooling, and API testing.',
    problem: 'Manual terminal commands for deploying and monitoring ECS services slowed releases and increased operational risk.',
    solution: 'Built an internal UI replacing manual commands with guided deployment inputs, implemented Spring Security RBAC services on PostgreSQL, and added 20+ JUnit 5 API tests.',
    impact: ['Cut AWS ECS deployment time from about 30 minutes to 5 minutes.'],
    architecture: ['Spring Boot', 'Spring Data JPA', 'Spring Security', 'PostgreSQL', 'AWS ECS'],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'AWS ECS', 'JUnit 5'],
  },
  {
    ...fallbackBase, _id: 'public-pos-erp', order: 4,
    title: 'POS and ERP Web Modules',
    description: 'Point-of-sale and ERP modules built with Laravel and MySQL for multi-branch retail operations.',
    role: 'PHP developer maintaining operational modules, validation, and data quality.',
    problem: 'Recurring defects and loose input validation generated 50+ monthly issue reports across branch operations.',
    solution: 'Fixed root-cause defects, tightened validation rules, and partnered with operations staff to streamline order processing.',
    impact: [
      'Supported 24+ branches and about 2,000 employees.',
      'Reduced monthly issue reports from 50+ to 5–12.',
    ],
    architecture: ['Laravel modules', 'MySQL', 'POS & ERP workflows'],
    technologies: ['PHP', 'Laravel', 'MySQL'],
  },
  {
    ...fallbackBase, _id: 'public-portfolio', category: 'personal', confidentiality: 'public', order: 5,
    title: 'Developer Portfolio and Project CMS',
    description: 'A publishing panel for project records, previews, and published case studies.',
    role: 'Designed and built the portfolio and its publishing workflow.',
    technologies: ['React', 'TypeScript', 'Express.js', 'MongoDB'],
  },
];

const payrollId = import.meta.env.VITE_PAYROLL_PROJECT_ID?.trim();
export function getPayrollProject(projects: Project[]) {
  return projects.find(({ _id, category }) => _id === payrollId && category === 'work') ??
    projects.find(({ title, category }) => title === 'Timekeeping and Payroll Workflow System' && category === 'work');
}

export function projectFragment(project: Project) {
  return 'project-' + project._id;
}

