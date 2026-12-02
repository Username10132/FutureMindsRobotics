import { type ReactNode, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useContact } from '@/components/contact-context';
import { adultOfficers, contactEmail, donateUrl, heroFiscalLine, placeLine, sponsorshipDocumentUrl } from '@/data/org';

export { useContact } from '@/components/contact-context';

const tabs = [
  { href: '/', label: 'Home', testId: 'home' },
  { href: '/first-lego-league', label: 'LEGO League', testId: 'fll' },
  { href: '/moon-base', label: 'Moon Base', testId: 'moon' },
  { href: '/arc', label: 'ARC', testId: 'arc' },
  { href: '/sponsors', label: 'Sponsors', testId: 'sponsors' },
  { href: '/about', label: 'About', testId: 'about' },
] as const;

function isCurrent(location: string, href: string) {
  return href === '/' ? location === '/' : location === href;
}

function Logo() {
  return (
    <Link href="/" className="font-display text-[1.35rem] leading-none tracking-[-.03em]" data-testid="link-logo">
      FutureMinds
    </Link>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const openContact = useContact();

  return (
      <div className="site-shell relative flex min-h-[100dvh] flex-col bg-[hsl(var(--background))]" id="top">
        <header className="fixed inset-x-0 top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/.92)] backdrop-blur-md">
          <nav className="section-wrap flex h-16 items-center justify-between gap-4" aria-label="Main navigation">
            <Logo />
            <div className="hidden items-center gap-6 text-sm font-semibold lg:flex">
              {tabs.map((tab) => (
                <Link key={tab.href} href={tab.href} className="nav-link" aria-current={isCurrent(location, tab.href) ? 'page' : undefined} data-testid={`link-nav-${tab.testId}`}>
                  {tab.label}
                </Link>
              ))}
              <a href={donateUrl} target="_blank" rel="noreferrer" className="rounded-md bg-[hsl(var(--primary))] px-3 py-2 text-sm font-semibold text-[hsl(var(--primary-foreground))]" data-testid="link-nav-donate">Donate</a>
            </div>
            <button type="button" onClick={() => setMenuOpen((open) => !open)} className="rounded-md border border-[hsl(var(--border))] p-2 lg:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </nav>
          {menuOpen && (
            <div id="mobile-menu" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 lg:hidden">
              <div className="grid gap-1">
                {tabs.map((tab) => (
                  <Link key={tab.href} href={tab.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 font-semibold hover:bg-[hsl(var(--muted))]" aria-current={isCurrent(location, tab.href) ? 'page' : undefined} data-testid={`link-mobile-${tab.testId}`}>
                    {tab.label}
                  </Link>
                ))}
                <a href={donateUrl} target="_blank" rel="noreferrer" className="rounded-xl px-4 py-3 font-semibold hover:bg-[hsl(var(--muted))]" data-testid="link-mobile-donate">Donate</a>
                <button type="button" onClick={() => { setMenuOpen(false); openContact('contact'); }} className="mt-2 flex items-center justify-center rounded-md bg-[hsl(var(--primary))] px-4 py-3 font-semibold text-[hsl(var(--primary-foreground))]" data-testid="button-mobile-contact">Contact</button>
              </div>
            </div>
          )}
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] py-12 text-[hsl(var(--foreground))]">
          <div className="section-wrap flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Logo />
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{heroFiscalLine}</p>
              <p className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">{placeLine}</p>
              <p className="mt-2 text-sm">Email: <a className="underline underline-offset-4" href={`mailto:${contactEmail}`} data-testid="text-footer-email">{contactEmail}</a></p>
              <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]" data-testid="text-footer-adult-officers">Adult officers: {adultOfficers.map((officer) => officer.name).join(' and ')}.</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {tabs.map((tab) => (
                <Link key={tab.href} href={tab.href} className="hover:text-[hsl(var(--primary))]" data-testid={`link-footer-${tab.testId}`}>{tab.label}</Link>
              ))}
              <a href={donateUrl} target="_blank" rel="noreferrer" className="hover:text-[hsl(var(--primary))]" data-testid="link-footer-donate">Donate</a>
            </div>
          </div>
          <div className="section-wrap mt-10 flex flex-col justify-between gap-3 border-t border-[hsl(var(--border))] pt-5 text-sm text-[hsl(var(--muted-foreground))] sm:flex-row sm:items-center">
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>© 2026 FutureMinds Robotics</span>
              <a href={sponsorshipDocumentUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4" data-testid="link-footer-fiscal-document">Fiscal sponsorship document</a>
            </span>
            <span>Monroe Township, New Jersey</span>
          </div>
        </footer>
      </div>
  );
}
