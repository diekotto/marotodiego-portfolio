import Section, { Tags } from '@/components/section';
import { services } from '@/lib/content';

export default function Services() {
  return (
    <Section
      id="services"
      index="01"
      label="Services"
      title="What I can take off your plate."
      intro="From a first architecture review to running the platform in production. Also: internal tooling, architecture reviews and mentoring."
    >
      <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
        {services.map((service, i) => (
          <article key={service.title} className="flex flex-col bg-background p-6 md:p-8">
            <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{service.title}</h3>
            <p className="mt-3 flex-grow text-muted-foreground">{service.body}</p>
            <div className="mt-6">
              <Tags items={service.tags} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
