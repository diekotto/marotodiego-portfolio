import Section, { Tags } from '@/components/section';
import { experience } from '@/lib/content';

export default function Experience() {
  return (
    <Section id="experience" index="04" label="Experience" title="From full-stack developer to platform architect.">
      <ol className="border-t border-border">
        {experience.map((item) => (
          <li key={item.company} className="grid gap-2 border-b border-border py-8 md:grid-cols-[9rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-muted-foreground md:pt-0.5">{item.period}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {item.role} <span className="font-normal text-muted-foreground">@ {item.company}</span>
              </h3>
              <p className="mt-2 text-muted-foreground">{item.body}</p>
              {item.stack && (
                <div className="mt-4">
                  <Tags items={item.stack} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
