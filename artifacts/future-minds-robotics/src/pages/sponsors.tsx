import { useState } from 'react';
import { createPortal } from 'react-dom';
import arcLogo from '@/assets/programs/american-rocketry-challenge.png';
import fllLogo from '@/assets/programs/first-lego-league-challenge.png';
import moonLogo from '@/assets/programs/moon-base-challenge.png';
import bioennoInk from '@/assets/sponsors/bioenno-power-ink.png';
import { SiteFrame, useContact } from '@/components/site-frame';
import { sponsorSections, sponsors, type CompetitionId, type Sponsor } from '@/data/sponsors';
import { useDocumentTitle } from '@/hooks/use-document-title';

const sectionMarks: Record<CompetitionId, { index: string; logo: string; alt: string; tone: string; wash: string }> = {
  fll: { index: '01', logo: fllLogo, alt: 'FIRST LEGO League Challenge logo', tone: 'bg-[hsl(var(--accent))]', wash: 'text-[hsl(var(--foreground)/.1)]' },
  'moon-base': { index: '02', logo: moonLogo, alt: 'NASA Moon Base Challenge logo', tone: 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]', wash: 'text-[hsl(var(--primary-foreground)/.14)]' },
  arc: { index: '03', logo: arcLogo, alt: 'American Rocketry Challenge logo', tone: 'bg-[hsl(var(--secondary))]', wash: 'text-[hsl(var(--foreground)/.1)]' },
};

const bioennoFall = [
  { left: '1%', size: '11rem', delay: '-0.4s', duration: '6.2s' },
  { left: '14%', size: '8rem', delay: '-3.1s', duration: '7.4s' },
  { left: '27%', size: '13rem', delay: '-1.6s', duration: '8.1s' },
  { left: '40%', size: '7.5rem', delay: '-5.2s', duration: '6.8s' },
  { left: '52%', size: '12rem', delay: '-2.4s', duration: '7.8s' },
  { left: '64%', size: '8.5rem', delay: '-4.4s', duration: '6.4s' },
  { left: '76%', size: '11.5rem', delay: '-0.9s', duration: '8.6s' },
  { left: '88%', size: '7rem', delay: '-3.8s', duration: '7.1s' },
  { left: '8%', size: '9rem', delay: '-6.1s', duration: '9s' },
  { left: '33%', size: '6.5rem', delay: '-2.8s', duration: '5.8s' },
  { left: '58%', size: '10rem', delay: '-5.6s', duration: '8.4s' },
  { left: '82%', size: '9.5rem', delay: '-1.2s', duration: '6.6s' },
];

function sponsorTestId(name: string) {
  return `link-sponsor-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

function BioennoField({ logo }: { logo: string }) {
  return createPortal(
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden bg-transparent" aria-hidden="true" data-testid="overlay-bioenno">
      <style>{'@keyframes bioenno-fall{from{transform:translateY(-12rem)}to{transform:translateY(calc(100vh + 12rem))}}'}</style>
      {bioennoFall.map((piece) => (
        <img
          key={`${piece.left}-${piece.delay}`}
          src={logo}
          alt=""
          className="absolute top-0 h-auto max-w-none"
          style={{
            left: piece.left,
            width: piece.size,
            animation: `bioenno-fall ${piece.duration} linear ${piece.delay} infinite`,
          }}
        />
      ))}
    </div>,
    document.body,
  );
}

function SponsorMark({ sponsor, onLogoEnter, onLogoLeave }: { sponsor: Sponsor; onLogoEnter?: () => void; onLogoLeave?: () => void }) {
  const dark = sponsor.surface === 'dark';
  return (
    <a
      href={sponsor.href}
      target="_blank"
      rel="noreferrer"
      data-testid={sponsorTestId(sponsor.name)}
      className={`flex min-w-[240px] flex-col items-start gap-4 rounded-[1.4rem] border-2 border-[hsl(var(--foreground))] px-6 py-6 shadow-[6px_6px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-1 ${dark ? 'bg-[hsl(var(--foreground))]' : 'bg-[hsl(var(--card))]'}`}
      onMouseEnter={onLogoEnter}
      onMouseLeave={onLogoLeave}
    >
      <img
        src={sponsor.logoSrc}
        alt={sponsor.alt}
        className="h-14 w-auto max-w-[220px] object-contain object-left"
      />
      <span className={`text-sm font-semibold ${dark ? 'text-[hsl(var(--card))]' : 'text-[hsl(var(--foreground))]'}`}>{sponsor.name}</span>
    </a>
  );
}

export default function SponsorsPage() {
  useDocumentTitle('Sponsors · FutureMinds Robotics');
  const openContact = useContact();
  const [showBrand, setShowBrand] = useState(false);
  const bioenno = sponsors.find((sponsor) => sponsor.href === 'https://www.bioennopower.com');
  return (
    <SiteFrame>
      <main className="relative isolate">
        {showBrand && bioenno ? <BioennoField logo={bioennoInk} /> : null}
        <section className="noisy relative z-10 overflow-hidden bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pb-20 sm:pt-40">
          <div className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="section-wrap relative">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">SPONSORS</p>
            <h1 className="font-display mt-4 max-w-4xl text-balance text-5xl font-bold leading-[.9] tracking-[-.06em] sm:text-7xl">Sponsors by competition.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">Our sponsors support the teams.</p>
          </div>
        </section>
        <section className="paper-grid relative z-10 py-16 sm:py-24" aria-labelledby="sponsors-by-competition">
          <div className="section-wrap">
            <p id="sponsors-by-competition" className="eyebrow mb-8 text-[hsl(var(--primary))]">By competition</p>
            <div className="grid gap-8">
              {sponsorSections.map((section) => {
                const mark = sectionMarks[section.id];
                const listed = sponsors.filter((sponsor) => sponsor.competition === section.id);
                const openToFirst = section.id === 'fll' || section.id === 'arc';
                return (
                  <article key={section.id} className={`relative min-h-[300px] overflow-hidden rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] p-8 shadow-[8px_8px_0_hsl(var(--foreground))] sm:min-h-[360px] sm:p-14 ${mark.tone}`} data-testid={`section-sponsors-${section.id}`}>
                    <p aria-hidden="true" className={`pointer-events-none absolute -right-2 -top-10 font-display text-[9rem] font-bold leading-none tracking-[-.08em] sm:text-[12rem] ${mark.wash}`}>{mark.index}</p>
                    <div className="relative flex min-h-[236px] flex-col items-start gap-10 sm:min-h-[248px]">
                      <div>
                        <p className="font-mono-custom text-[10px] tracking-[.16em]">{mark.index}</p>
                        <div className="mt-6 flex items-center gap-5">
                          <img src={mark.logo} alt={mark.alt} className="h-16 w-auto max-w-[140px] rounded-md bg-[hsl(var(--card))] object-contain p-2 sm:h-20" />
                          <h2 className="font-display text-4xl font-bold tracking-[-.05em] sm:text-6xl">{section.title}</h2>
                        </div>
                      </div>
                      {listed.length > 0 ? (
                        <ul className="flex flex-wrap gap-4">
                          {listed.map((sponsor) => (
                            <li key={sponsor.href}>
                              <SponsorMark sponsor={sponsor} onLogoEnter={sponsor.href === 'https://www.bioennopower.com' ? () => setShowBrand(true) : undefined} onLogoLeave={sponsor.href === 'https://www.bioennopower.com' ? () => setShowBrand(false) : undefined} />
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {openToFirst ? (
                        <button type="button" onClick={() => openContact('contact')} className="inline-flex w-fit shrink-0 items-center rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] px-6 py-4 text-lg font-semibold text-[hsl(var(--card))] shadow-[5px_5px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1" data-testid={`button-first-sponsor-${section.id}`}>Want to be our first sponsor?</button>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
