import type { Metadata } from 'next';
import Hero from '@/components/hero';
import Services from '@/components/services';
import Work from '@/components/work';
import Engagement from '@/components/engagement';
import Experience from '@/components/experience';
import Stack from '@/components/stack';
import OpenSource from '@/components/open-source';
import Credentials from '@/components/credentials';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import { services, siteUrl } from '@/lib/content';

const title = 'Diego Maroto — Freelance Cloud & DevOps Architect';
const description =
  'Freelance Cloud & DevOps architect working remotely for clients worldwide. AWS, Azure, Kubernetes, Terraform, CI/CD and security for regulated environments.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_US', url: '/', siteName: 'marotodiego.com', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': services.map((service) => ({
    '@type': 'Service',
    name: service.title,
    description: service.body,
    provider: { '@id': `${siteUrl}/#person` },
    areaServed: 'Worldwide',
  })),
};

export default function Home() {
  return (
    <main id="top" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <Services />
      <Work />
      <Engagement />
      <Experience />
      <Stack />
      <OpenSource />
      <Credentials />
      <Contact />
      <Footer />
    </main>
  );
}
