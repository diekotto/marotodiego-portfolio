import { ArrowUpRightIcon } from 'lucide-react';
import Section, { Tags } from '@/components/section';
import { contact, openSource } from '@/lib/content';

export default function OpenSource() {
  return (
    <Section
      id="open-source"
      index="06"
      label="Open source"
      title="Tools I built because I needed them."
      intro="GitHub Actions and CLIs used in real pipelines, plus contributions upstream."
    >
      <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
        {openSource.map((item) => (
          <li key={item.name} className="bg-background">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col p-6 transition-colors hover:bg-card"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-semibold tracking-tight group-hover:text-primary">{item.name}</h3>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {item.kind === 'author' ? 'author' : 'contributor'}
              </p>
              <p className="mt-3 flex-grow text-sm text-muted-foreground">{item.body}</p>
              <div className="mt-4">
                <Tags items={item.tags} />
              </div>
            </a>
          </li>
        ))}
      </ul>
      <a
        href={contact.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        github.com/diekotto <ArrowUpRightIcon className="h-4 w-4" />
      </a>
    </Section>
  );
}
