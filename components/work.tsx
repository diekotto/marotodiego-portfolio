import Link from 'next/link';
import Section from '@/components/section';
import { industries, work } from '@/lib/content';

export default function Work() {
  return (
    <Section
      id="work"
      index="02"
      label="Selected work"
      title="Platforms that hold up under audit."
      intro="Client names stay private. The problems and the outcomes don't."
    >
      <ol className="border-t border-border">
        {work.map((item) => (
          <li key={item.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-[11rem_1fr] md:gap-8">
            <p className="font-mono text-xs uppercase tracking-wider text-primary md:pt-1.5">{item.area}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {item.href ? (
                  <Link
                    className="underline decoration-primary/60 underline-offset-4 hover:text-primary"
                    href={item.href}
                  >
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </h3>
              <p className="mt-2 text-muted-foreground">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Industries served</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {industries.map((industry) => (
            <li key={industry} className="border border-border px-3 py-1.5 text-sm">
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
