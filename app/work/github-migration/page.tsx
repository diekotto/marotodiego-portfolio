import type { Metadata } from 'next';
import { ArrowDownIcon, ArrowRightIcon } from 'lucide-react';
import { contact, githubMigrationPath, profile, siteUrl } from '@/lib/content';

const title = 'Bitbucket & Jenkins to GitHub Migration Consulting';
const description =
  'Plan and pilot your migration from Bitbucket and Jenkins to GitHub and GitHub Actions with an independent DevOps architect who led a 2,000+ repository migration.';

export const metadata: Metadata = {
  title: `${title} — ${profile.name}`,
  description,
  alternates: { canonical: githubMigrationPath },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: githubMigrationPath,
    siteName: 'marotodiego.com',
    title,
    description,
  },
  twitter: { card: 'summary_large_image', title, description },
};

const assessment = [
  {
    title: 'Inventory and dependencies',
    body: 'Map repositories, Jenkins jobs, shared libraries and the teams that own them. Identify which workflows must be ready before each team can move.',
  },
  {
    title: 'Security and release risks',
    body: 'Review access, secrets, runners and required checks. Define how to verify that critical builds and deployments still work after the move.',
  },
  {
    title: 'Pilot and rollout plan',
    body: 'Choose a representative set of repositories, agree on verification and rollback criteria, and plan the migration in waves.',
  },
];

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'GitHub migration assessment',
  description,
  url: `${siteUrl}${githubMigrationPath}`,
  provider: { '@id': `${siteUrl}/#person` },
  areaServed: 'Worldwide',
};

const subject = encodeURIComponent('GitHub migration assessment');
const body = encodeURIComponent(
  'Approximate number of repositories and pipelines:\nTarget date (if known):\nMain constraint:\nHow you found me (optional):\n',
);

export default function GithubMigration() {
  return (
    <main id="top" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, '\\u003c') }}
      />
      <header className="relative overflow-hidden border-b border-border">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative py-16 md:py-24">
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Migrate Bitbucket and Jenkins to GitHub
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            If your team has a migration coming up, I can help assess what needs to move, pilot the switch to GitHub
            Actions and plan how to keep releases running through the rollout.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#migration-contact"
              className="inline-flex min-h-11 items-center gap-2 bg-primary px-5 text-sm font-medium text-primary-foreground"
            >
              Discuss your migration <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              href="#case-study"
            >
              See the 2,000+ repository case <ArrowDownIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <section id="case-study" className="container scroll-mt-14 py-14 md:py-20">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          The 2,000+ repository migration
        </h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
          I led a migration of more than 2,000 repositories from Bitbucket to GitHub. Alongside the repository move, I
          modernized Jenkins pipelines into reusable GitHub Actions workflows with standard stages for testing, security
          validation and deployment. The new workflows gave teams a common way to run those checks and ship changes from
          GitHub.
        </p>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container py-14 md:py-20">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            What you get from an assessment
          </h2>
          <ol className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
            {assessment.map((item) => (
              <li key={item.title} className="bg-card p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-muted-foreground">
            You can use the plan with your own team or bring me in to help run the pilot and migration.
          </p>
        </div>
      </section>

      <section id="migration-contact" className="container scroll-mt-14 py-14 md:py-20">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Tell me what needs to move</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          An approximate repository count, a target date if you have one and your biggest concern are enough to start. I
          work remotely on B2B contracts in English or Spanish.
        </p>
        <a
          href={`mailto:${contact.email}?subject=${subject}&body=${body}`}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-lg font-medium text-primary underline underline-offset-4"
        >
          {contact.email} <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
