'use client';

import { useEffect, useState } from 'react';
import { MenuIcon, MoonIcon, SunIcon, XIcon } from 'lucide-react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { contact } from '@/lib/content';

const navItems = [
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#work' },
  { name: 'Engagement', href: '/#engagement' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Open source', href: '/#open-source' },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="inline-flex h-10 w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {/* Render a fixed-size placeholder until mounted to avoid a hydration mismatch */}
      {mounted ? (
        isDark ? (
          <SunIcon className="h-4 w-4" />
        ) : (
          <MoonIcon className="h-4 w-4" />
        )
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container flex h-14 items-center justify-between gap-4">
        <Link href="/#top" className="shrink-0 font-mono text-sm font-medium">
          diego<span className="text-primary">.</span>maroto
        </Link>

        {/* Desktop nav — CSS breakpoint only, no JS media query (avoids hydration flash) */}
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
          <ThemeToggle />
          <Link
            href="/#contact"
            className="inline-flex h-9 items-center border border-primary/60 px-4 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Hire me
          </Link>
        </div>

        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="container flex flex-col border-t border-border pb-4 md:hidden">
          {[...navItems, { name: 'Contact', href: '/#contact' }].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-border py-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
          <a
            href={contact.mailto}
            className="mt-4 inline-flex h-11 items-center justify-center bg-primary text-sm font-medium text-primary-foreground"
          >
            Start a project
          </a>
        </div>
      )}
    </nav>
  );
}
