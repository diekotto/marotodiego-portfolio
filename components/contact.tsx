import { ArrowRightIcon } from 'lucide-react';
import { contact } from '@/lib/content';

const channels = [
  { label: 'linkedin', value: 'in/diegomaroto', href: contact.linkedin },
  { label: 'github', value: 'diekotto', href: contact.github },
  { label: 'blog', value: 'dev.to/diek', href: contact.blog },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border bg-card">
      <div className="container grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span className="text-primary">08</span> / Contact
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Have a platform to build, migrate or untangle?
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Send a few lines about the problem, your timeline and whether you need architecture, hands-on delivery or
            both.
          </p>
          <a
            href={contact.mailto}
            className="group mt-10 inline-flex items-center gap-3 border-b-2 border-primary pb-1 text-2xl font-semibold tracking-tight transition-colors hover:text-primary md:text-3xl"
          >
            {contact.email}
            <ArrowRightIcon className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <dl className="self-end border-t border-border font-mono text-sm lg:col-span-5">
          {channels.map((c) => (
            <div key={c.label} className="grid grid-cols-[7rem_1fr] border-b border-border py-3">
              <dt className="text-muted-foreground">{c.label}</dt>
              <dd>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  {c.value}
                </a>
              </dd>
            </div>
          ))}
          <div className="grid grid-cols-[7rem_1fr] border-b border-border py-3">
            <dt className="text-muted-foreground">based in</dt>
            <dd>Alicante, Spain (CET)</dd>
          </div>
          <div className="grid grid-cols-[7rem_1fr] border-b border-border py-3">
            <dt className="text-muted-foreground">works</dt>
            <dd>Remote, worldwide</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
