import { ArrowRightIcon } from 'lucide-react';
import { contact, facts, profile, spec } from '@/lib/content';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container relative grid gap-12 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 border border-border bg-background/70 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-ok opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-ok" />
            </span>
            Open to new freelance engagements · worldwide
          </p>

          {/* h1 carries name + role (what people search for); the big headline is the pitch */}
          <h1 className="mt-8 font-mono text-sm font-normal text-muted-foreground">
            {profile.name} <span className="text-primary">/</span> {profile.role}
          </h1>
          <p className="mt-3 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {profile.headline}
          </p>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{profile.summary}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={contact.mailto}
              className="group inline-flex h-11 items-center gap-2 bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Start a project
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className="inline-flex h-11 items-center border border-border bg-background/70 px-5 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              See selected work
            </a>
          </div>
        </div>

        <aside className="border border-border bg-card lg:col-span-5" aria-label="Profile summary">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-xs text-muted-foreground">
            <span>
              <span className="text-primary">$</span> diek --describe
            </span>
            <span aria-hidden="true">● ● ●</span>
          </div>
          <dl className="divide-y divide-border font-mono text-[13px]">
            {spec.map(({ key, value }) => (
              <div key={key} className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5">
                <dt className="text-muted-foreground">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-border px-4 py-2.5 font-mono text-xs text-muted-foreground">
            <span className="text-primary">$</span>
            <span className="term-cursor" aria-hidden="true" />
          </p>
        </aside>
      </div>

      <div className="container relative">
        {/* gap-px over a border-colored background draws the table rules without per-cell border logic */}
        <dl className="grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-4">
          {facts.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse bg-background px-4 py-6 md:px-6 md:py-8">
              <dt className="mt-1 font-mono text-xs text-muted-foreground">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight md:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
