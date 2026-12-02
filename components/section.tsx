import type React from 'react';

// Datasheet-style section: an indexed label + headline column on the left, content on the right.
export default function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-border">
      <div className="container grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <span className="text-primary">{index}</span> / {label}
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
            {intro && <p className="mt-4 max-w-md text-muted-foreground">{intro}</p>}
          </div>
        </header>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
