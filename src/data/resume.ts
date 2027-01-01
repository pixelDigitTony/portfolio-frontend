export interface StackItem {
  name: string;
  icon: string;
  href: string;
}

const title = 'Full Stack Developer';

export const resume = {
  name: 'Anthony Joshua T. Uy',
  title,
  location: 'Davao City, Philippines',
  phone: '+63 947 596 3451',
  phoneHref: 'tel:+639475963451',
  email: 'anthonyjosh_uy@outlook.com',
  linkedin: 'https://www.linkedin.com/in/averageanthonym/',
  github: 'https://github.com/pixelDigitTony',
  resumeUrl: '/Anthony-Joshua-T-Uy-resume-final.pdf',
  specialty: 'payroll, timekeeping, CRM, and ERP platforms',
  summary:
    '4+ years of experience building payroll, timekeeping, CRM, and ERP software. Designed and maintained a multi-tenant SaaS platform that manages 10,000–12,000 employee records across 6–10 companies.',
  careerHighlights: [
    {
      value: '10k–12k',
      label: 'Employee records supported',
      detail: 'Across a multi-tenant SaaS platform serving 6–10 companies',
    },
    {
      value: '90%',
      label: 'Faster application load',
      detail: 'Reduced load time from 4.0 to 0.4 seconds via lazy loading, session caching, and request deduplication',
    },
    {
      value: '83%',
      label: 'Faster ECS deployment',
      detail: 'Cut AWS ECS deployment time from about 30 minutes to 5 minutes with guided inputs',
    },
    {
      value: '24+',
      label: 'Branches supported',
      detail: 'Through Laravel and MySQL POS and ERP systems for about 2,000 employees',
    },
  ],
  productDomains: ['Multi-tenant SaaS', 'CRM', 'Payroll', 'Timekeeping', 'POS', 'ERP'],
  skills: {
    core: [
      { name: 'React', icon: 'simple-icons:react', href: 'https://react.dev/' },
      { name: 'TypeScript', icon: 'simple-icons:typescript', href: 'https://www.typescriptlang.org/' },
      { name: 'Node.js', icon: 'simple-icons:nodedotjs', href: 'https://nodejs.org/' },
      { name: 'Spring Boot', icon: 'simple-icons:springboot', href: 'https://spring.io/projects/spring-boot' },
      { name: 'Laravel', icon: 'simple-icons:laravel', href: 'https://laravel.com/' },
      { name: 'MongoDB', icon: 'simple-icons:mongodb', href: 'https://www.mongodb.com/' },
    ] satisfies StackItem[],
    groups: [
      {
        label: 'Languages',
        icon: 'mdi:code-tags',
        items: [
          { name: 'TypeScript', icon: 'simple-icons:typescript', href: 'https://www.typescriptlang.org/' },
          { name: 'JavaScript', icon: 'simple-icons:javascript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
          { name: 'Java', icon: 'simple-icons:openjdk', href: 'https://www.java.com/' },
          { name: 'PHP', icon: 'simple-icons:php', href: 'https://www.php.net/' },
          { name: 'SQL', icon: 'mdi:database-search-outline', href: 'https://developer.mozilla.org/en-US/docs/Glossary/SQL' },
          { name: 'C#', icon: 'simple-icons:sharp', href: 'https://dotnet.microsoft.com/languages/csharp' },
          { name: 'C++', icon: 'simple-icons:cplusplus', href: 'https://isocpp.org/' },
          { name: 'Kotlin', icon: 'simple-icons:kotlin', href: 'https://kotlinlang.org/' },
        ] satisfies StackItem[],
      },
      {
        label: 'Backend & APIs',
        icon: 'mdi:server',
        items: [
          { name: 'Spring Boot', icon: 'simple-icons:springboot', href: 'https://spring.io/projects/spring-boot' },
          { name: 'Spring Data JPA', icon: 'simple-icons:spring', href: 'https://spring.io/projects/spring-data-jpa' },
          { name: 'Node.js', icon: 'simple-icons:nodedotjs', href: 'https://nodejs.org/' },
          { name: 'Express.js', icon: 'simple-icons:express', href: 'https://expressjs.com/' },
          { name: 'Laravel', icon: 'simple-icons:laravel', href: 'https://laravel.com/' },
          { name: 'CodeIgniter', icon: 'simple-icons:codeigniter', href: 'https://codeigniter.com/' },
          { name: 'REST APIs', icon: 'mdi:api', href: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
          { name: 'GraphQL', icon: 'simple-icons:graphql', href: 'https://graphql.org/' },
          { name: 'Microservices', icon: 'mdi:source-branch', href: 'https://spring.io/microservices' },
          { name: 'Spring Security', icon: 'simple-icons:springsecurity', href: 'https://spring.io/projects/spring-security' },
        ] satisfies StackItem[],
      },
      {
        label: 'Frontend',
        icon: 'mdi:layers-outline',
        items: [
          { name: 'React', icon: 'simple-icons:react', href: 'https://react.dev/' },
          { name: 'Vue 2 and 3', icon: 'simple-icons:vuedotjs', href: 'https://vuejs.org/' },
          { name: 'Vite', icon: 'simple-icons:vite', href: 'https://vite.dev/' },
          { name: 'Thymeleaf', icon: 'simple-icons:thymeleaf', href: 'https://www.thymeleaf.org/' },
          { name: 'jQuery', icon: 'simple-icons:jquery', href: 'https://jquery.com/' },
          { name: 'AJAX', icon: 'mdi:swap-horizontal', href: 'https://developer.mozilla.org/en-US/docs/Glossary/AJAX' },
          { name: 'HTML', icon: 'simple-icons:html5', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
          { name: 'CSS', icon: 'simple-icons:css', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
        ] satisfies StackItem[],
      },
      {
        label: 'UI & Design Systems',
        icon: 'mdi:palette-outline',
        items: [
          { name: 'Figma', icon: 'simple-icons:figma', href: 'https://www.figma.com/' },
          { name: 'shadcn/ui', icon: 'simple-icons:shadcnui', href: 'https://ui.shadcn.com/' },
          { name: 'Material UI', icon: 'simple-icons:mui', href: 'https://mui.com/' },
          { name: 'Mantine UI', icon: 'simple-icons:mantine', href: 'https://mantine.dev/' },
        ] satisfies StackItem[],
      },
      {
        label: 'Data & Messaging',
        icon: 'mdi:database-outline',
        items: [
          { name: 'MySQL', icon: 'simple-icons:mysql', href: 'https://www.mysql.com/' },
          { name: 'MongoDB', icon: 'simple-icons:mongodb', href: 'https://www.mongodb.com/' },
          { name: 'PostgreSQL', icon: 'simple-icons:postgresql', href: 'https://www.postgresql.org/' },
          { name: 'Firebase', icon: 'simple-icons:firebase', href: 'https://firebase.google.com/' },
          { name: 'Supabase', icon: 'simple-icons:supabase', href: 'https://supabase.com/' },
          { name: 'Kafka', icon: 'simple-icons:apachekafka', href: 'https://kafka.apache.org/' },
          { name: 'RabbitMQ', icon: 'simple-icons:rabbitmq', href: 'https://www.rabbitmq.com/' },
        ] satisfies StackItem[],
      },
      {
        label: 'Cloud & Deployment',
        icon: 'mdi:cloud-upload-outline',
        items: [
          { name: 'AWS ECS', icon: 'mdi:aws', href: 'https://aws.amazon.com/ecs/' },
          { name: 'Docker', icon: 'simple-icons:docker', href: 'https://www.docker.com/' },
          { name: 'Git', icon: 'simple-icons:git', href: 'https://git-scm.com/' },
          { name: 'Render', icon: 'simple-icons:render', href: 'https://render.com/' },
          { name: 'Vercel', icon: 'simple-icons:vercel', href: 'https://vercel.com/' },
          { name: 'Cloudflare', icon: 'simple-icons:cloudflare', href: 'https://www.cloudflare.com/' },
          { name: 'PuTTY', icon: 'simple-icons:putty', href: 'https://www.chiark.greenend.org.uk/~sgtatham/putty/' },
        ] satisfies StackItem[],
      },
      {
        label: 'Testing & Build Tools',
        icon: 'mdi:check-decagram-outline',
        items: [
          { name: 'Playwright', icon: 'simple-icons:playwright', href: 'https://playwright.dev/' },
          { name: 'Vitest', icon: 'simple-icons:vitest', href: 'https://vitest.dev/' },
          { name: 'Jest', icon: 'simple-icons:jest', href: 'https://jestjs.io/' },
          { name: 'JUnit 5', icon: 'simple-icons:junit5', href: 'https://junit.org/junit5/' },
          { name: 'Postman', icon: 'simple-icons:postman', href: 'https://www.postman.com/' },
          { name: 'Maven', icon: 'simple-icons:apachemaven', href: 'https://maven.apache.org/' },
        ] satisfies StackItem[],
      },
      {
        label: 'AI-Assisted Coding',
        icon: 'mdi:robot-outline',
        items: [
          { name: 'Grok Build (IDE)', icon: 'mdi:code-braces-box', href: 'https://docs.x.ai/build/overview' },
          { name: 'Antigravity', icon: 'mdi:orbit', href: 'https://antigravity.google/' },
          { name: 'Codex', icon: 'simple-icons:openai', href: 'https://chatgpt.com/codex' },
          { name: 'AI Arena', icon: 'mdi:trophy-outline', href: 'https://arena.ai/' },
        ] satisfies StackItem[],
      },
      {
        label: 'Cross-Platform Apps',
        icon: 'mdi:devices',
        items: [
          { name: 'Electron', icon: 'simple-icons:electron', href: 'https://www.electronjs.org/' },
          { name: 'Expo', icon: 'simple-icons:expo', href: 'https://expo.dev/' },
          { name: 'Flutter', icon: 'simple-icons:flutter', href: 'https://flutter.dev/' },
          { name: 'React Native', icon: 'simple-icons:react', href: 'https://reactnative.dev/' },
          { name: 'Android XML', icon: 'simple-icons:android', href: 'https://developer.android.com/develop/ui/views/layout/declaring-layout' },
        ] satisfies StackItem[],
      },
    ],
  },
  languages: ['English', 'Tagalog', 'Visayan'],
  education: {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Ateneo de Davao University',
    location: 'Davao City',
    classYear: 'Class of 2021',
  },
  experience: [
    {
      role: title,
      company: 'Sparkle Star International Corporation',
      location: 'Davao City, Philippines',
      period: 'Aug 2023 – Present',
      highlights: [
        'Cut payroll and timekeeping processing from three business days to about half a day via batched breaklist generation, bulk shift scheduling, automated overtime/holiday reconciliation, and hierarchical allowance rules.',
        'Built the platform with React, TypeScript, Node.js, and MongoDB; refactored 10+ features across two apps for client-configurable approval flows, store-level overrides, and feature flags in a shared codebase.',
        'Led weekly releases and cut production build time from 10 minutes to 2 minutes by migrating two CRA/CRACO frontends to Vite, standardizing on date-fns, and converting MUI imports to direct subpaths.',
        'Reduced app load time by 90% (4.0 to 0.4 seconds) via lazy loading, session caching, and request deduplication; cut a critical API from 8 to 2 seconds with batched $in/.lean() queries and MongoDB indexes.',
        'Added request validation, ObjectId/date guards, chunk-load recovery, and Vitest/Jest/Playwright tests across two apps, cutting recurring production incidents from nearly daily to about once a month.',
        'Automated lead capture, company-isolated applicant onboarding (dynamic forms, auto-registration, exam-to-document workflows), contact-form email routing, and PDF/Excel reporting.',
        'Reviewed code and mentored three interns and one developer.',
      ],
    },
    {
      role: 'Java Developer',
      company: 'ChatChatABC Philippines Inc.',
      location: 'Davao City, Philippines',
      period: 'Oct 2022 – Jul 2023',
      highlights: [
        'Built an internal interface for deploying and monitoring AWS ECS services. Replacing manual commands with guided inputs cut deployment time from about 30 minutes to 5 minutes.',
        'Developed Java services with Spring Boot, Spring Data JPA, and PostgreSQL. Implemented authentication and role-based access control with Spring Security.',
        'Wrote 20+ JUnit 5 tests for backend APIs.',
      ],
    },
    {
      role: 'PHP Developer',
      company: 'Apollo Lighting',
      location: 'Davao City, Philippines',
      period: 'Feb 2022 – Aug 2022',
      highlights: [
        'Maintained point-of-sale (POS) and ERP systems built with Laravel and MySQL for a company with 24+ branches and about 2,000 employees.',
        'Fixed recurring defects and tightened validation, reducing monthly issue reports from 50+ to 5–12.',
        'Worked with operations staff to streamline order processing and resolve data quality issues.',
      ],
    },
  ],
};
