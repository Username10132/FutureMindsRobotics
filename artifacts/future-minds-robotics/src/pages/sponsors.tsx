import arcLogo from '@/assets/programs/american-rocketry-challenge.png';
import fllLogo from '@/assets/programs/first-lego-league-challenge.png';
import moonLogo from '@/assets/programs/moon-base-challenge.png';
import { SiteFrame, useContact } from '@/components/site-frame';
import { sponsorSections, sponsors, type CompetitionId, type Sponsor } from '@/data/sponsors';
import { useDocumentTitle } from '@/hooks/use-document-title';

const sectionMarks: Record<CompetitionId, { index: string; logo: string; alt: string; tone: string; wash: string }> = {
  fll: { index: '01', logo: fllLogo, alt: 'FIRST LEGO League Challenge logo', tone: 'bg-[hsl(var(--accent))]', wash: 'text-[hsl(var(--foreground)/.1)]' },
  'moon-base': { index: '02', logo: moonLogo, alt: 'NASA Moon Base Challenge logo', tone: 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]', wash: 'text-[hsl(var(--primary-foreground)/.14)]' },
  arc: { index: '03', logo: arcLogo, alt: 'American Rocketry Challenge logo', tone: 'bg-[hsl(var(--secondary))]', wash: 'text-[hsl(var(--foreground)/.1)]' },
};

function sponsorTestId(name: string) {
  return `link-sponsor-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

function CardSpark({ id }: { id: CompetitionId }) {
  switch (id) {
    case 'fll':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute bottom-8 right-8 hidden h-16 w-24 sm:block">
          <span className="absolute right-8 top-0 block h-9 w-9 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] shadow-[3px_3px_0_hsl(var(--foreground))]" />
          <span className="absolute right-0 top-5 block h-9 w-9 rotate-12 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] shadow-[3px_3px_0_hsl(var(--foreground))]" />
        </div>
      );
    case 'moon-base':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-10 hidden h-24 w-24 sm:block">
          <span className="absolute inset-2 rounded-full border-2 border-dashed border-[hsl(var(--primary-foreground)/.55)]" />
          <span className="absolute left-1/2 top-0 block h-5 w-5 -translate-x-1/2 rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] shadow-[3px_3px_0_hsl(var(--foreground))]" />
        </div>
      );
    case 'arc':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute bottom-8 right-10 hidden items-end gap-3 sm:flex">
          <span className="mb-1 block h-10 w-10 rotate-12 rounded-2xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] shadow-[3px_3px_0_hsl(var(--foreground))]" />
          <span className="font-display text-5xl leading-none text-[hsl(var(--foreground))]">✦</span>
        </div>
      );
    default: {
      const unknown: never = id;
      return unknown;
    }
  }
}

function SponsorMark({ sponsor }: { sponsor: Sponsor }) {
  const dark = sponsor.surface === 'dark';
  return (
    <a
      href={sponsor.href}
      target="_blank"
      rel="noreferrer"
      data-testid={sponsorTestId(sponsor.name)}
      className={`flex min-w-[240px] -rotate-1 flex-col items-start gap-4 rounded-[1.4rem] border-2 border-[hsl(var(--foreground))] px-6 py-6 shadow-[6px_6px_0_hsl(var(--secondary))] transition-transform hover:-translate-y-1 hover:rotate-0 ${dark ? 'bg-[hsl(var(--foreground))]' : 'bg-[hsl(var(--card))]'}`}
    >
      <img src={sponsor.logoSrc} alt={sponsor.alt} className="h-14 w-auto max-w-[220px] object-contain object-left" />
      <span className={`text-sm font-semibold ${dark ? 'text-[hsl(var(--card))]' : 'text-[hsl(var(--foreground))]'}`}>{sponsor.name}</span>
    </a>
  );
}

export default function SponsorsPage() {
  useDocumentTitle('Sponsors · FutureMinds Robotics');
  const openContact = useContact();
  return (
    <SiteFrame>
      <main>
        <section className="noisy relative overflow-hidden bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pb-20 sm:pt-40">
          <div className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="section-wrap relative">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">SPONSORS</p>
            <h1 className="font-display mt-4 max-w-4xl text-balance text-5xl font-bold leading-[.9] tracking-[-.06em] sm:text-7xl">Sponsors by competition.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">Our sponsors support the teams.</p>
          </div>
        </section>
        <section className="paper-grid py-16 sm:py-24" aria-labelledby="sponsors-by-competition">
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
                    <CardSpark id={section.id} />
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
                              <SponsorMark sponsor={sponsor} />
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {openToFirst ? (
                        <button type="button" onClick={() => openContact('contact')} className="inline-flex w-fit shrink-0 rotate-1 items-center rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] px-6 py-4 text-lg font-semibold text-[hsl(var(--card))] shadow-[5px_5px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1 hover:rotate-0" data-testid={`button-first-sponsor-${section.id}`}>Want to be our first sponsor?</button>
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
