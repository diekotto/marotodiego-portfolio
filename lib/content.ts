// Single source of truth for the portfolio copy. Keep it in sync with cv/diegomaroto-cv.pdf.

// Canonical origin. The apex redirects to www.
export const siteUrl = 'https://www.marotodiego.com';
export const githubMigrationPath = '/work/github-migration';

export const contact = {
  email: 'hola@marotodiego.com',
  mailto: 'mailto:hola@marotodiego.com?subject=Freelance%20project%20enquiry',
  linkedin: 'https://www.linkedin.com/in/diegomaroto',
  github: 'https://github.com/diekotto',
  blog: 'https://dev.to/diek',
};

export const profile = {
  name: 'Diego Maroto',
  role: 'Freelance Cloud & DevOps Architect',
  headline: 'I design, secure and automate cloud platforms.',
  summary:
    'Independent Cloud & DevOps architect. Since 2019 I have helped teams in banking, air traffic control, payments and e-commerce run AWS, Azure and Kubernetes platforms with CI/CD and security built in from day one — not bolted on later.',
};

// Rendered as the `diek --describe` key/value block in the hero.
export const spec: { key: string; value: string }[] = [
  { key: 'role', value: 'Cloud & DevOps Architect / Engineer' },
  { key: 'mode', value: 'Freelance only · B2B contracts' },
  { key: 'location', value: 'Alicante, Spain · remote worldwide' },
  { key: 'timezone', value: 'CET / CEST (UTC+1 / UTC+2)' },
  { key: 'languages', value: 'Spanish (native) · English (professional)' },
  { key: 'billing', value: 'EU intra-community operator (VIES)' },
  { key: 'payment', value: 'EUR · USD · Bitcoin · stablecoins' },
  { key: 'certified', value: 'AWS Solutions Architect · Terraform' },
];

export const facts: { value: string; label: string }[] = [
  { value: '2019', label: 'freelancing since' },
  { value: '2,000+', label: 'repositories migrated to GitHub' },
  { value: '6', label: 'industries, from banking to ATC' },
  { value: '2010', label: 'shipping software since' },
];

export const industries = [
  'Banking',
  'Air traffic control',
  'AI integration',
  'Crypto & payments',
  'Large-scale retail e-commerce',
  'B2B digitalization',
];

export const services: { title: string; body: string; tags: string[] }[] = [
  {
    title: 'Cloud platform architecture',
    body: 'AWS and Azure platforms for regulated environments: IAM, private networking, Kubernetes, autoscaling, RBAC, GitOps and observability. Terraform-first, documented, reviewable.',
    tags: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'Argo CD'],
  },
  {
    title: 'CI/CD & software delivery',
    body: 'Reusable pipeline components for testing, security gates, artifact promotion and releases. Build-once-promote, push-on-green and canary deployments. Large migrations off Jenkins and Bitbucket.',
    tags: ['GitHub Actions', 'Jenkins', 'Canary', 'Release management'],
  },
  {
    title: 'Security, identity & secrets',
    body: 'Least-privilege machine identities for CI/CD and GitOps, credential provisioning with approvals and traceability, and hardened container supply chains. No secrets in source control, ever.',
    tags: ['IAM', 'Secrets management', 'Supply chain', 'RBAC'],
  },
  {
    title: 'Secure AI enablement',
    body: 'Gateways that let employees use OpenAI and Anthropic under access control, auditing and data protection, plus restricted execution environments for internal AI agents.',
    tags: ['LLM gateways', 'Audit', 'Data protection', 'AI agents'],
  },
];

export const work: { area: string; title: string; body: string; href?: string }[] = [
  {
    area: 'CI/CD · Migration',
    title: '2,000+ repositories from Bitbucket to GitHub',
    body: 'Led the migration and modernized Jenkins pipelines into reusable GitHub Actions workflows with standard testing, security validation and deployment stages.',
    href: githubMigrationPath,
  },
  {
    area: 'AI governance · Banking',
    title: 'Secure AI middleware for bank employees',
    body: 'Built middleware that gives staff access to OpenAI and Anthropic platforms while enforcing access controls, auditing, data protection and corporate policies.',
  },
  {
    area: 'Platform · Regulated',
    title: 'AWS & Azure platforms for regulated environments',
    body: 'Private networking, Kubernetes, autoscaling, RBAC, secrets integration, GitOps, observability and sandboxed runtimes for internal AI agents.',
  },
  {
    area: 'Identity · Secrets',
    title: 'Credential provisioning with zero secrets in git',
    body: 'Approval-based workflows with traceability, temporary credentials and concurrency controls; machine identities and least privilege for CI/CD and GitOps tooling.',
  },
  {
    area: 'Supply chain',
    title: 'Controlled container builds and distribution',
    body: 'Multi-stage builds and internal distribution processes that reduce external dependencies and mitigate software supply-chain risk.',
  },
  {
    area: 'Tooling',
    title: 'Internal tools for operations teams',
    body: 'Stress testing, pipeline verification, network discovery, reachability validation and self-service tooling that removes tickets from the critical path.',
  },
];

export const engagement: { title: string; body: string }[] = [
  {
    title: 'Freelance only',
    body: 'I work exclusively as an independent contractor under B2B agreements. I am not looking for permanent positions.',
  },
  {
    title: 'Anywhere in the world',
    body: 'Remote-first, for clients in any country, based in Spain (CET). Working in Spanish or English.',
  },
  {
    title: 'EU-ready invoicing',
    body: 'Registered in Spain as an EU intra-community operator (VIES). EU businesses are invoiced under the reverse-charge mechanism.',
  },
  {
    title: 'Flexible payment',
    body: 'Invoices in EUR or USD, paid by bank transfer — or in Bitcoin and major stablecoins if that suits your treasury better.',
  },
];

export const formats: { title: string; body: string }[] = [
  {
    title: 'Architecture & review',
    body: 'Assess an existing platform or design a new one: target architecture, risks, and a pragmatic roadmap.',
  },
  {
    title: 'Hands-on delivery',
    body: 'I build it: infrastructure, pipelines, tooling and runbooks, embedded with your team.',
  },
  {
    title: 'Team enablement',
    body: 'Mentoring on cloud-native, serverless and microservice patterns so your team owns what we ship.',
  },
];

export const experience: { period: string; company: string; role: string; body: string; stack?: string[] }[] = [
  {
    period: '2019 — now',
    company: 'marotodiego.com',
    role: 'Cloud & DevOps Architect · Freelance',
    body: 'Cloud, software and automation for clients across banking, AI integration, air traffic control, crypto and payments, large-scale retail e-commerce and B2B digitalization. Architecture guidance across infrastructure, security, networking, delivery and platform engineering.',
    stack: [
      'AWS',
      'Azure',
      'Kubernetes',
      'GitHub Actions',
      'Argo CD',
      'Jenkins',
      'Terraform',
      'Bash',
      'Python',
      'Node.js',
    ],
  },
  {
    period: '2022 — 2025',
    company: 'Softtek',
    role: 'Cloud Architect',
    body: 'AWS architecture consulting, design and implementation. DevOps and automation with Terraform and GitHub Actions; scripting in Node.js, Python and Bash. Mentored the team on cloud-native, microservice and serverless strategies.',
    stack: ['AWS', 'Terraform', 'GitHub Actions', 'Serverless', 'ECS Fargate'],
  },
  {
    period: '2020 — 2022',
    company: 'Bit2Me',
    role: 'Software Engineer',
    body: 'Crypto-exchange services in NestJS and TypeScript on Google Cloud and Kubernetes, with parallel pod processing coordinated through Redis.',
    stack: ['NestJS', 'TypeScript', 'MongoDB', 'PostgreSQL', 'GCP', 'Kubernetes', 'Redis'],
  },
  {
    period: '2018 — 2019',
    company: 'Aire Networks',
    role: 'Software Engineer',
    body: 'High-frequency data mining with Python and MongoDB, Node.js REST APIs, Angular front-ends and PHP back-end services.',
  },
  {
    period: '2010 — 2018',
    company: 'Earlier',
    role: 'Freelance programmer, QA & full-stack DevOps',
    body: 'Freelance development and test automation (Selenium, JUnit), plus full-stack and server operations at Mooqia and 3dids.',
  },
];

export const stack: { area: string; items: string[] }[] = [
  {
    area: 'Cloud',
    items: ['AWS — Lambda, API Gateway, ECS/Fargate, EKS, RDS, DynamoDB, SQS, SNS', 'Azure', 'Google Cloud'],
  },
  { area: 'Infrastructure as code', items: ['Terraform', 'CloudFormation', 'CDK'] },
  { area: 'Containers & GitOps', items: ['Docker', 'Kubernetes', 'Argo CD'] },
  { area: 'CI/CD', items: ['GitHub Actions', 'Jenkins', 'SonarQube'] },
  { area: 'Languages', items: ['Bash', 'Python', 'Node.js / TypeScript'] },
  { area: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'DynamoDB', 'InfluxDB'] },
  { area: 'Observability', items: ['Prometheus', 'Grafana', 'ELK', 'CloudWatch', 'Sentry', 'New Relic'] },
  { area: 'Security', items: ['IAM', 'KMS', 'VPC design', 'Secrets management', 'OWASP', 'Pentesting'] },
];

export const openSource: { name: string; kind: 'author' | 'contributor'; body: string; tags: string[]; url: string }[] =
  [
    {
      name: 'AI Pull Review',
      kind: 'author',
      body: 'Turns every PR into a conversation with Claude: flags bugs, reviews architecture, checks docs and estimates cost. Showcased in the Ready Tensor Agentic AI Innovation Challenge 2025.',
      tags: ['GitHub Action', 'Node.js', 'Anthropic'],
      url: 'https://github.com/diekotto/ai-pull-review',
    },
    {
      name: 'Code Digest Action',
      kind: 'author',
      body: 'LLM-ready digest of any repository — metadata, directory map and per-file summaries — via GitHub Action or npx.',
      tags: ['GitHub Action', 'CLI', 'AI'],
      url: 'https://github.com/diekotto/code-digest-action',
    },
    {
      name: 'Sonar Scanner Analysis',
      kind: 'author',
      body: 'Runs SonarQube and the scanner inside CI and uploads a Markdown report. No external server; works for private and air-gapped repos.',
      tags: ['GitHub Action', 'Docker', 'SonarQube'],
      url: 'https://github.com/diekotto/sonar-scanner-analysis',
    },
    {
      name: 'Repository Dispatch',
      kind: 'author',
      body: 'Fans a workflow out to other repositories through repository_dispatch events with custom JSON payloads.',
      tags: ['GitHub Action', 'Automation'],
      url: 'https://github.com/diekotto/repository-dispatch',
    },
    {
      name: 'Redlock K8s Laboratory',
      kind: 'author',
      body: 'Reference for Redlock-based distributed locking and cron scheduling across services, with Compose and Kubernetes manifests.',
      tags: ['Kubernetes', 'Redis', 'Node.js'],
      url: 'https://github.com/diekotto/redlock-k8s-laboratory',
    },
    {
      name: 'Readme AI',
      kind: 'contributor',
      body: 'Shipped a GitHub Action wrapper, added a Spanish locale and refactored the CLI for larger Claude context windows.',
      tags: ['CLI', 'GitHub Action'],
      url: 'https://github.com/eli64s/readme-ai',
    },
    {
      name: 'Size Limit',
      kind: 'contributor',
      body: 'Fixed pnpm-workspace resolution, added a Vite example and triaged bundle-size regressions.',
      tags: ['JavaScript', 'CI'],
      url: 'https://github.com/ai/size-limit',
    },
  ];

export const certifications: { name: string; issuer: string }[] = [
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services' },
  { name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp' },
  { name: 'Docker, Compose & Swarm', issuer: 'Udemy' },
  { name: 'Pentesting: Detecta, Defiende 2023', issuer: 'Udemy' },
];

export const education: { name: string; school: string; year: string }[] = [
  {
    name: "Master's in Applied AI & Production Process Optimization",
    school: 'UTAMED',
    year: '2026',
  },
  { name: 'Computer Engineering', school: "Universitat d'Alacant", year: '2021' },
  { name: "Master's in Business Analytics & Big Data", school: 'Universidad Camilo José Cela', year: '2020' },
  { name: 'Postgraduate in Web Application Development', school: 'Universidad Católica de Ávila', year: '2011' },
];

export const awards: { name: string; year: string }[] = [
  { name: 'Invited to the Ready Tensor Agentic AI Innovation Challenge with AI Pull Review', year: '2025' },
  { name: 'Silver League — Hypersonic Hackathon', year: '2016' },
  { name: 'Best Tech Business Project — Yuzz Alicante', year: '2015' },
  { name: 'Best Applied Science & Technology Business Project — Mooqia', year: '2015' },
];
