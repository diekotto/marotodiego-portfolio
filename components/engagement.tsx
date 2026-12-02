import Section from '@/components/section';
import { engagement, formats } from '@/lib/content';

export default function Engagement() {
  return (
    <Section
      id="engagement"
      index="03"
      label="Engagement"
      title="How working together looks."
      intro="Clear terms up front, so we can spend our time on the platform."
    >
      <dl className="grid gap-px border border-border bg-border md:grid-cols-3">
        {engagement.map((item) => (
          <div key={item.title} className="bg-card p-6">
            <dt className="font-semibold">{item.title}</dt>
            <dd className="mt-2 text-sm text-muted-foreground">{item.body}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-12 font-mono text-xs uppercase tracking-widest text-muted-foreground">Typical formats</p>
      <ol className="mt-4 border-t border-border">
        {formats.map((format, i) => (
          <li
            key={format.title}
            className="grid gap-1 border-b border-border py-5 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6"
          >
            <span className="font-mono text-xs text-primary sm:pt-1">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-semibold">{format.title}</h3>
            <p className="text-muted-foreground">{format.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
