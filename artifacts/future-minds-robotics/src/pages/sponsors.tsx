import arcLogo from '@/assets/programs/american-rocketry-challenge.png';
import fllLogo from '@/assets/programs/first-lego-league-challenge.png';
import moonLogo from '@/assets/programs/moon-base-challenge.png';
import { SiteFrame } from '@/components/site-frame';
import { sponsorSections, sponsors, type CompetitionId, type Sponsor } from '@/data/sponsors';
import { useDocumentTitle } from '@/hooks/use-document-title';

const sectionMarks: Record<CompetitionId, { index: string; logo: string; alt: string; tone: string; wash: string }> = {
  'moon-base': { index: '01', logo: moonLogo, alt: 'NASA Moon Base Challenge logo', tone: 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]', wash: 'text-[hsl(var(--primary-foreground)/.14)]' },
  arc: { index: '02', logo: arcLogo, alt: 'American Rocketry Challenge logo', tone: 'bg-[hsl(var(--secondary))]', wash: 'text-[hsl(var(--foreground)/.1)]' },
  fll: { index: '03', logo: fllLogo, alt: 'FIRST LEGO League Challenge logo', tone: 'bg-[hsl(var(--accent))]', wash: 'text-[hsl(var(--foreground)/.1)]' },
};

function sponsorTestId(name: string) {
  return `link-sponsor-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

function SponsorMark({ sponsor }: { sponsor: Sponsor }) {
  const dark = sponsor.surface === 'dark';
  return (
    <a
      href={sponsor.href}
      target="_blank"
      rel="noreferrer"
      data-testid={sponsorTestId(sponsor.name)}
      className={`flex min-w-[240px] flex-col items-start gap-4 rounded-[1.4rem] border-2 border-[hsl(var(--foreground))] px-6 py-6 shadow-[6px_6px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-1 ${dark ? 'bg-[hsl(var(--foreground))]' : 'bg-[hsl(var(--card))]'}`}
    >
      <img src={sponsor.logoSrc} alt={sponsor.alt} className="h-14 w-auto max-w-[220px] object-contain object-left" />
      <span className={`text-sm font-semibold ${dark ? 'text-[hsl(var(--card))]' : 'text-[hsl(var(--foreground))]'}`}>{sponsor.name}</span>
    </a>
  );
}

export default function SponsorsPage() {
  useDocumentTitle('Sponsors · FutureMinds Robotics');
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
            <div className="grid gap-5">
              {sponsorSections.map((section) => {
                const mark = sectionMarks[section.id];
                const listed = sponsors.filter((sponsor) => sponsor.competition === section.id);
                return (
                  <article key={section.id} className={`relative overflow-hidden rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] p-7 shadow-[8px_8px_0_hsl(var(--foreground))] sm:p-10 ${mark.tone}`} data-testid={`section-sponsors-${section.id}`}>
                    <p aria-hidden="true" className={`pointer-events-none absolute -right-1 -top-8 font-display text-[7.5rem] font-bold leading-none tracking-[-.08em] sm:text-[9rem] ${mark.wash}`}>{mark.index}</p>
                    <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <p className="font-mono-custom text-[10px] tracking-[.16em]">{mark.index}</p>
                        <div className="mt-5 flex items-center gap-4">
                          <img src={mark.logo} alt={mark.alt} className="h-14 w-auto max-w-[120px] rounded-md bg-[hsl(var(--card))] object-contain p-1.5" />
                          <h2 className="font-display text-4xl font-bold tracking-[-.05em] sm:text-5xl">{section.title}</h2>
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
