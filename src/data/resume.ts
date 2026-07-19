export interface StackItem {
  name: string;
  icon: string;
  href: string;
}

export const resume = {
  name: 'Anthony Joshua T. Uy',
  title: 'Senior Full Stack Developer',
  location: 'Davao City, PH',
  phone: '+63 9475963451',
  phoneHref: 'tel:+639475963451',
  email: 'anthonyjosh_uy@outlook.com',
  linkedin: 'https://www.linkedin.com/in/averageanthonym/',
  github: 'https://github.com/pixelDigitTony',
  resumeUrl: '/Anthony-Joshua-T-Uy-resume-final.pdf',
  specialty: 'SaaS, payroll, CRM, ERP, and automation platforms',
  summary:
    'Senior Full Stack Developer with 4+ years of experience building and modernizing business-critical SaaS, payroll, CRM, ERP, and automation platforms using React, TypeScript, Node.js, Spring Boot, and Laravel. Experienced in application architecture, performance optimization, production reliability, and end-to-end product delivery. Led technical decisions, reviewed code, and mentored developers while supporting systems serving organizations with up to 12,000 employee records.',
  careerHighlights: [
    {
      value: '10k–12k',
      label: 'Employee records supported',
      detail: 'Across a multi-tenant platform serving approximately 6–10 companies',
    },
    {
      value: '90%',
      label: 'Faster application load',
      detail: 'Reduced measured load time from 4.0 seconds to 0.4 seconds',
    },
    {
      value: '83%',
      label: 'Faster ECS deployment',
      detail: 'Cut deployment time from approximately 30 minutes to five',
    },
    {
      value: '24+',
      label: 'Branches supported',
      detail: 'Through Laravel and MySQL POS and ERP applications',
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
          { name: 'ExpressJS', icon: 'simple-icons:express', href: 'https://expressjs.com/' },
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
          { name: 'Vue 2/3', icon: 'simple-icons:vuedotjs', href: 'https://vuejs.org/' },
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
          { name: 'Render', icon: 'simple-icons:render', href: 'https://render.com/' },
          { name: 'Vercel', icon: 'simple-icons:vercel', href: 'https://vercel.com/' },
          { name: 'Cloudflare', icon: 'simple-icons:cloudflare', href: 'https://www.cloudflare.com/' },
          { name: 'Docker', icon: 'simple-icons:docker', href: 'https://www.docker.com/' },
          { name: 'Git', icon: 'simple-icons:git', href: 'https://git-scm.com/' },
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
      role: 'Senior Full Stack Developer',
      company: 'Sparkle Star International Corporation',
      location: 'Davao City, PH',
      period: '08/2023 – Present',
      highlights: [
        'Architected and maintained a multi-tenant platform using React, TypeScript, Node.js, and MongoDB, supporting approximately 6–10 companies and 10,000–12,000 employee records.',
        'Refactored two production applications spanning 10+ features across two major modules, enabling client-specific configurations without duplicating the core system.',
        'Reduced payroll and timekeeping operations for 10,000–12,000 employees from three business days to approximately half a day.',
        'Reduced measured application load time from 4.0 seconds to 0.4 seconds, production build time from 10 minutes to two, and a critical API process from eight seconds to two.',
        'Reduced recurring incidents across two applications from nearly daily to approximately monthly through root-cause fixes, stronger validation, and improved error handling.',
        'Built lead-capture, email-automation, applicant-onboarding, sales follow-up, and reporting workflows that replaced repetitive manual work.',
        'Led architectural decisions and weekly production delivery while reviewing peer code and mentoring three interns and one developer.',
      ],
    },
    {
      role: 'Java Developer',
      company: 'ChatChatABC Philippines Inc.',
      location: 'Davao City, PH',
      period: '10/2022 – 07/2023',
      highlights: [
        'Developed backend services using Java, Spring Boot, Spring Data JPA, and PostgreSQL, with authentication and role-based authorization through Spring Security.',
        'Created 20+ JUnit 5 tests across all backend API endpoints, improving automated validation and regression coverage.',
        'Built an internal UI for deploying and monitoring AWS ECS services, replacing repetitive terminal commands with guided, button-based controls.',
        'Reduced ECS deployment time from approximately 30 minutes to five minutes—an 83% improvement—while supporting code reviews, monitoring, troubleshooting, and maintenance.',
      ],
    },
    {
      role: 'PHP Developer',
      company: 'Apollo Lighting',
      location: 'Davao City, PH',
      period: '02/2022 – 08/2022',
      highlights: [
        'Maintained and enhanced Laravel and MySQL-based POS and ERP applications supporting 24+ branches and an organization of approximately 2,000 employees.',
        'Developed and supported inventory, sales, purchasing, accounting, reporting, delivery, and logistics workflows.',
        'Reduced reported application issues from 50+ per month to approximately 5–12 through root-cause fixes, stronger validation, and maintenance delivery.',
        'Streamlined order processing and worked directly with operational users to translate data-quality and workflow problems into technical solutions.',
      ],
    },
  ],
};
