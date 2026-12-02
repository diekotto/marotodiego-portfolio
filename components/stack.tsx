import Section from '@/components/section';
import { stack } from '@/lib/content';

export default function Stack() {
  return (
    <Section
      id="stack"
      index="05"
      label="Stack"
      title="Boring, proven tools — on purpose."
      intro="I pick the simplest thing that will still work in three years, and avoid dependencies that don't pay their way."
    >
      <dl className="border-t border-border">
        {stack.map((row) => (
          <div key={row.area} className="grid gap-1 border-b border-border py-4 md:grid-cols-[13rem_1fr] md:gap-8">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground md:pt-1">{row.area}</dt>
            <dd>{row.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
