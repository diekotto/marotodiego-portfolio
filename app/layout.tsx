import type React from 'react';
import type { Metadata } from 'next';
import '@/app/globals.css';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Navbar from '@/components/navbar';
import { contact, profile, siteUrl } from '@/lib/content';

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

const defaultTitle = `${profile.name} — ${profile.role}`;

// Defaults for every route (including 404). Pages override title/description/canonical.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: `%s — ${profile.name}` },
  description: profile.summary,
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: { type: 'website', locale: 'en_US', siteName: 'marotodiego.com' },
  twitter: { card: 'summary_large_image' },
};

const personId = `${siteUrl}/#person`;
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.name,
      jobTitle: profile.role,
      url: siteUrl,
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
