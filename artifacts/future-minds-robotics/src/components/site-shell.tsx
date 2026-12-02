import { type ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import logoImage from '@assets/future-minds-robotics-logo-clean.png';
import { adultOfficers, contactEmail, donateUrl, heroFiscalLine, placeLine } from '@/data/org';
import { orgNav, programNav, type NavItem } from '@/data/teams';

function isCurrent(location: string, href: string) {
  return href === '/' ? location === '/' : location === href;
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" data-testid="link-logo">
      <img src={logoImage} alt="" className="h-11 w-11 object-contain" />
      <span className="leading-tight">
        <span className="block text-sm font-semibold tracking-tight">FutureMinds Robotics</span>
        <span className="block text-xs text-[hsl(var(--muted-foreground))]">{placeLine}</span>
      </span>
    </Link>
  );
}

function NavAnchor({
  item,
  location,
  className,
  testId,
  children,
  onClick,
}: {
  item: NavItem;
  location: string;
  className: string;
  testId: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const current = isCurrent(location, item.href);
  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={current ? 'page' : undefined}
      title={item.title}
      className={className}
      data-testid={testId}
    >
      {children}
    </Link>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <div className="site-shell relative min-h-[100dvh]" id="top">
      <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]">
        <div className="h-1 bg-[hsl(var(--primary))]" />
        <nav className="section-wrap flex items-center justify-between gap-4 py-3" aria-label="Main navigation">
          <Logo />
          <div className="hidden items-center gap-6 text-sm font-semibold md:flex">
            {orgNav.map((item) => (
              <NavAnchor key={item.href} item={item} location={location} className="nav-link" testId={`link-nav-${item.testId}`}>
                {item.label}
              </NavAnchor>
            ))}
            <a href={donateUrl} target="_blank" rel="noreferrer" className="nav-link" data-testid="link-nav-donate">Donate</a>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="border border-[hsl(var(--foreground))] px-3 py-2 text-sm font-semibold md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            data-testid="button-mobile-menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </nav>
        {menuOpen && (
          <div id="mobile-menu" className="section-wrap pb-4 md:hidden">
            <div className="grid max-h-[70dvh] gap-1 overflow-y-auto border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-2">
              {orgNav.map((item) => (
                <NavAnchor
                  key={item.href}
                  item={item}
                  location={location}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-sm px-3 py-3 font-semibold ${isCurrent(location, item.href) ? 'bg-[hsl(var(--muted))]' : ''}`}
                  testId={`link-mobile-${item.testId}`}
                >
                  {item.menuLabel}
                </NavAnchor>
              ))}
              <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wide text-[hsl(var(--muted-foreground))]">Programs</p>
              {programNav.map((item) => (
                <NavAnchor
                  key={item.href}
                  item={item}
                  location={location}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-sm px-3 py-3 ${isCurrent(location, item.href) ? 'bg-[hsl(var(--muted))]' : ''}`}
                  testId={`link-mobile-${item.testId}`}
                >
                  {item.menuLabel}
                </NavAnchor>
              ))}
              <a href={donateUrl} target="_blank" rel="noreferrer" className="rounded-sm px-3 py-3 font-semibold" data-testid="link-mobile-donate">Donate</a>
            </div>
          </div>
        )}
        <nav className="border-t border-[hsl(var(--border))]" aria-label="Programs">
          <div className="section-wrap flex gap-5 overflow-x-auto py-2 text-sm">
            {programNav.map((item) => (
              <NavAnchor key={item.href} item={item} location={location} className="nav-link shrink-0 py-1" testId={`link-program-${item.testId}`}>
                {item.menuLabel}
              </NavAnchor>
            ))}
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="mt-16 border-t border-[hsl(var(--border))] bg-[hsl(var(--foreground))] py-10 text-[hsl(var(--card))]">
        <div className="section-wrap grid gap-8 md:grid-cols-[1.3fr_.8fr_.8fr]">
          <div>
            <p className="font-display text-2xl">FutureMinds Robotics</p>
            <p className="mt-2 text-sm text-[hsl(var(--card)/.8)]">{placeLine}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[hsl(var(--card)/.85)]">{heroFiscalLine}</p>
            <p className="mt-4 text-sm">
              Email: <a className="underline" href={`mailto:${contactEmail}`} data-testid="text-footer-email">{contactEmail}</a>
            </p>
            <p className="mt-2 text-sm" data-testid="text-footer-adult-officers">
              Adult officers: {adultOfficers.map((officer) => officer.name).join(' and ')}.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-[hsl(var(--card)/.6)]">Programs</p>
            {programNav.map((item) => (
              <NavAnchor key={item.href} item={item} location={location} className="hover:underline" testId={`link-footer-${item.testId}`}>
                {item.menuLabel}
              </NavAnchor>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-[hsl(var(--card)/.6)]">Organization</p>
            {orgNav.filter((item) => item.href !== '/').map((item) => (
              <NavAnchor key={item.href} item={item} location={location} className="hover:underline" testId={`link-footer-${item.testId}`}>
                {item.menuLabel}
              </NavAnchor>
            ))}
            <a href={donateUrl} target="_blank" rel="noreferrer" className="hover:underline" data-testid="link-footer-donate">Donate</a>
          </div>
        </div>
        <div className="section-wrap mt-8 border-t border-[hsl(var(--card)/.15)] pt-4 text-xs text-[hsl(var(--card)/.6)]">
          © 2026 FutureMinds Robotics
        </div>
      </footer>
    </div>
  );
}
