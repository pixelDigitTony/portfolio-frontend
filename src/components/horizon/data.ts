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
    description: 'A shared workspace for goals, customer workflows, automation, and tenant-specific operations.',
    role: 'Lead full-stack developer across architecture and production delivery.',
    impact: ['Supported approximately 6–10 companies and 10,000–12,000 employee records.'],
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
  },
  {
    ...fallbackBase, _id: 'public-payroll', order: 2, featured: true,
    title: 'Timekeeping and Payroll Workflow System',
    description: 'Attendance, review, and payroll preparation workflows for HR teams.',
    role: 'Owned workflow design, data entry, and review states.',
    impact: ['Cut payroll and timekeeping operations from three business days to about half a day for 10,000–12,000 employees.'],
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
  },
  {
    ...fallbackBase, _id: 'public-banking', order: 3,
    title: 'Banking Microservice Automation',
    description: 'An internal deployment and monitoring workflow for AWS ECS services.',
    role: 'Java developer responsible for automation, testing, and delivery.',
    impact: ['Reduced deployment time from about 30 minutes to five minutes.'],
    technologies: ['Java', 'Spring Boot', 'JUnit 5'],
  },
  {
    ...fallbackBase, _id: 'public-pos-erp', order: 4,
    title: 'POS and ERP Web Modules',
    description: 'Operational modules supporting inventory, sales, purchasing, and reporting.',
    role: 'PHP developer maintaining operational modules and supporting users.',
    impact: ['Supported applications used across 24+ branches.'],
    technologies: ['PHP', 'Laravel', 'MySQL'],
  },
  {
    ...fallbackBase, _id: 'public-portfolio', category: 'personal', confidentiality: 'public', order: 5,
    title: 'Developer Portfolio and Project CMS',
    description: 'A publishing panel for project records, previews, and published case studies.',
    role: 'Designed and built the portfolio and its publishing workflow.',
    technologies: ['React', 'TypeScript', 'Express', 'MongoDB'],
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

