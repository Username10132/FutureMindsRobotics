import { type ReactNode, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import logoImage from '@assets/future-minds-robotics-logo-clean.png';
import { useContact } from '@/components/contact-context';
import { adultOfficers, contactEmail, donateUrl, heroFiscalLine, placeLine, sponsorshipDocumentUrl } from '@/data/org';

export { useContact } from '@/components/contact-context';

const tabs = [
  { href: '/', label: 'Home', testId: 'home' },
  { href: '/first-lego-league', label: 'LEGO League', testId: 'fll' },
  { href: '/moon-base', label: 'Moon Base', testId: 'moon' },
  { href: '/arc', label: 'ARC', testId: 'arc' },
  { href: '/sponsors', label: 'Sponsors', testId: 'sponsors' },
] as const;

function isCurrent(location: string, href: string) {
  return href === '/' ? location === '/' : location === href;
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" data-testid="link-logo">
      <img src={logoImage} alt="" className="h-14 w-14 shrink-0 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] object-contain p-1 shadow-[4px_4px_0_hsl(var(--foreground))]" />
      <span className="leading-none">
        <span className="font-display block text-[15px] font-bold tracking-tight">FUTURE MINDS</span>
        <span className="font-mono-custom mt-1 block text-[9px] tracking-[.16em] opacity-70">ROBOTICS</span>
      </span>
    </Link>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const openContact = useContact();

  return (
      <div className="site-shell relative min-h-[100dvh] bg-[hsl(var(--background))]" id="top">
        <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--secondary))]">
          <nav className="section-wrap flex h-20 items-center justify-between gap-4" aria-label="Main navigation">
            <Logo />
            <div className="hidden items-center gap-6 text-sm font-semibold lg:flex">
              {tabs.map((tab) => (
                <Link key={tab.href} href={tab.href} className="nav-link" aria-current={isCurrent(location, tab.href) ? 'page' : undefined} data-testid={`link-nav-${tab.testId}`}>
                  {tab.label}
                </Link>
              ))}
              <a href={donateUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--foreground))] px-4 py-2.5 text-[hsl(var(--card))] transition-transform hover:-translate-y-0.5" data-testid="link-nav-donate">Donate <ArrowUpRight size={15} /></a>
            </div>
            <button type="button" onClick={() => setMenuOpen((open) => !open)} className="rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-2.5 lg:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </nav>
          {menuOpen && (
            <div id="mobile-menu" className="section-wrap rounded-2xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-4 shadow-[5px_5px_0_hsl(var(--foreground))] lg:hidden">
              <div className="grid gap-1">
                {tabs.map((tab) => (
                  <Link key={tab.href} href={tab.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 font-semibold hover:bg-[hsl(var(--muted))]" aria-current={isCurrent(location, tab.href) ? 'page' : undefined} data-testid={`link-mobile-${tab.testId}`}>
                    {tab.label}
                  </Link>
                ))}
                <a href={donateUrl} target="_blank" rel="noreferrer" className="rounded-xl px-4 py-3 font-semibold hover:bg-[hsl(var(--muted))]" data-testid="link-mobile-donate">Donate</a>
                <button type="button" onClick={() => { setMenuOpen(false); openContact('contact'); }} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-4 py-3 font-semibold text-[hsl(var(--primary-foreground))]" data-testid="button-mobile-contact">Contact <ArrowUpRight size={15} /></button>
              </div>
            </div>
          )}
        </header>
        {children}
        <footer className="bg-[hsl(var(--foreground))] py-10 text-[hsl(var(--card))]">
          <div className="section-wrap flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Logo />
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[hsl(var(--card)/.7)]">{heroFiscalLine}</p>
              <p className="mt-3 text-sm text-[hsl(var(--card)/.7)]">{placeLine}</p>
              <p className="mt-2 text-sm">Email: <a className="underline decoration-[hsl(var(--secondary))] underline-offset-4" href={`mailto:${contactEmail}`} data-testid="text-footer-email">{contactEmail}</a></p>
              <p className="mt-2 text-sm text-[hsl(var(--card)/.7)]" data-testid="text-footer-adult-officers">Adult officers: {adultOfficers.map((officer) => officer.name).join(' and ')}.</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[hsl(var(--card)/.75)]">
              {tabs.map((tab) => (
                <Link key={tab.href} href={tab.href} className="hover:text-[hsl(var(--secondary))]" data-testid={`link-footer-${tab.testId}`}>{tab.label}</Link>
              ))}
              <a href={donateUrl} target="_blank" rel="noreferrer" className="hover:text-[hsl(var(--secondary))]" data-testid="link-footer-donate">Donate</a>
            </div>
          </div>
          <div className="section-wrap mt-10 flex flex-col justify-between gap-3 border-t border-[hsl(var(--card)/.15)] pt-5 font-mono-custom text-[9px] tracking-[.12em] text-[hsl(var(--card)/.4)] sm:flex-row sm:items-center">
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>© 2026 FUTURE MINDS ROBOTICS</span>
              <a href={sponsorshipDocumentUrl} target="_blank" rel="noreferrer" className="underline decoration-[hsl(var(--secondary))] underline-offset-4 hover:text-[hsl(var(--secondary))]" data-testid="link-footer-fiscal-document">Fiscal sponsorship document</a>
            </span>
            <span>MONROE TOWNSHIP, NEW JERSEY</span>
          </div>
        </footer>
      </div>
  );
}
