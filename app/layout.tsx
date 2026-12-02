import type React from 'react';
import type { Metadata } from 'next';
import '@/app/globals.css';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Navbar from '@/components/navbar';
import { contact, profile, services, siteUrl } from '@/lib/content';

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

const title = 'Diego Maroto — Freelance Cloud & DevOps Architect';
const description =
  'Freelance Cloud & DevOps architect working remotely for clients worldwide. AWS, Azure, Kubernetes, Terraform, CI/CD and security for regulated environments.';
const url = siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords: [
    'Freelance Cloud Architect',
    'Freelance DevOps',
    'AWS',
    'Azure',
    'Terraform',
    'Kubernetes',
    'CI/CD',
    'GitHub Actions',
    'Platform Engineering',
    'Diego Maroto',
  ],
  authors: [{ name: profile.name, url }],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_US', url: '/', siteName: 'marotodiego.com', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

// Person + the freelance service they offer, so search engines (and AI answers) see a hireable service, not just a CV.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${url}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      url,
      email: contact.email,
      address: { '@type': 'PostalAddress', addressLocality: 'Alicante', addressCountry: 'ES' },
      knowsLanguage: ['es', 'en'],
      knowsAbout: [
        'AWS',
        'Azure',
        'Kubernetes',
        'Terraform',
        'GitHub Actions',
        'CI/CD',
        'Platform engineering',
        'Cloud security',
      ],
      sameAs: [contact.linkedin, contact.github, contact.blog],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${url}/#service`,
      name: `${profile.name} — ${profile.role}`,
      url,
      email: contact.email,
      image: `${url}/opengraph-image`,
      description,
      founder: { '@id': `${url}/#person` },
      address: { '@type': 'PostalAddress', addressLocality: 'Alicante', addressCountry: 'ES' },
      areaServed: 'Worldwide',
      currenciesAccepted: 'EUR, USD, BTC',
      paymentAccepted: 'Bank transfer, Bitcoin, Stablecoins',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.body },
        })),
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
