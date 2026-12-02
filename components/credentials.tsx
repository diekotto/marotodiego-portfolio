import type React from 'react';
import Section from '@/components/section';
import { awards, certifications, education } from '@/lib/content';

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="border-b border-border pb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {title}
      </h3>
      <ul className="divide-y divide-border">{children}</ul>
    </div>
  );
}

function Row({ title, meta }: { title: string; meta: string }) {
  return (
    <li className="py-4">
      <p className="font-medium leading-snug">{title}</p>
      <p className="mt-1 font-mono text-xs text-muted-foreground">{meta}</p>
    </li>
  );
}

export default function Credentials() {
  return (
    <Section id="credentials" index="07" label="Credentials" title="Certified, educated, occasionally awarded.">
      <div className="grid gap-10 md:grid-cols-2">
        <Column title="Certifications">
          {certifications.map((c) => (
            <Row key={c.name} title={c.name} meta={c.issuer} />
          ))}
        </Column>
        <Column title="Education">
          {education.map((e) => (
            <Row key={e.name} title={e.name} meta={`${e.school} · ${e.year}`} />
          ))}
        </Column>
        <div className="md:col-span-2">
          <Column title="Recognition">
            {awards.map((a) => (
              <Row key={a.name} title={a.name} meta={a.year} />
            ))}
          </Column>
        </div>
      </div>
    </Section>
  );
}
