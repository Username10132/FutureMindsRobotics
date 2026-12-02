import { Link } from 'wouter';
import arcLogo from '@/assets/programs/american-rocketry-challenge.png';
import fllLogo from '@/assets/programs/first-lego-league-challenge.png';
import moonLogo from '@/assets/programs/moon-base-challenge.png';
import { SponsorList } from '@/components/sponsor-list';
import { SiteFrame } from '@/components/site-frame';
import { adultOfficers, fiscalSponsorshipUrl, hcbOrgUrl, heroFiscalLine, legalStatus, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

const programs = [
  { href: '/first-lego-league', kicker: 'Team 62281 · since 2023', title: 'FIRST LEGO League', text: 'High school mentors and grades 4–8. A season of building, explaining, and trying the run again.', testId: 'fll', logo: fllLogo, alt: 'FIRST LEGO League Challenge logo', width: 480, height: 107 },
  { href: '/moon-base', kicker: '2026–27 · High School', title: 'Moon Base', text: 'Power Generation and Storage, the first of the six NASA topics.', testId: 'moon', logo: moonLogo, alt: 'NASA Moon Base Challenge logo', width: 270, height: 270 },
  { href: '/arc', kicker: '2027 · Monroe Township', title: 'American Rocketry Challenge', text: 'Five students from Monroe Township.', testId: 'arc', logo: arcLogo, alt: 'American Rocketry Challenge logo', width: 360, height: 200 },
];

export default function Home() {
  useDocumentTitle('FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="pb-16 pt-28 sm:pb-24 sm:pt-36" aria-labelledby="hero-title">
          <div className="section-wrap grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-[hsl(var(--primary))]">{placeLine}</p>
              <h1 id="hero-title" className="font-display mt-3 max-w-[12ch] text-[2.6rem] font-medium leading-[1.05] tracking-[-.03em] text-balance sm:text-6xl">FutureMinds Robotics</h1>
              <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-[hsl(var(--muted-foreground))] sm:text-xl">Students in {placeLine} build, compete, and mentor. Three teams share one workshop: FIRST LEGO League, the NASA Moon Base Challenge, and the American Rocketry Challenge.</p>
              <div className="mt-8">
                <Link href="/sponsors" className="inline-flex rounded-md bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))]" data-testid="link-home-sponsor">Sponsor us</Link>
              </div>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[hsl(var(--muted-foreground))]" data-testid="text-fiscal-hero">{heroFiscalLine}</p>
            </div>
            <figure>
              <img src="/workshop.jpg" alt="Students working on a competition robot in the workshop" width={960} height={720} fetchPriority="high" className="aspect-[4/3] w-full rounded-lg object-cover" />
              <figcaption className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">The workshop, Monroe Township.</figcaption>
            </figure>
          </div>
        </section>

        <section id="programs" className="border-t border-[hsl(var(--border))] py-16 sm:py-24" aria-labelledby="programs-title">
          <div className="section-wrap">
            <h2 id="programs-title" className="font-display max-w-[16ch] text-4xl font-medium leading-tight tracking-[-.03em] sm:text-5xl">Three teams. One workshop.</h2>
            <div className="mt-12 border-t border-[hsl(var(--foreground))]">
              {programs.map((program) => (
                <Link key={program.href} href={program.href} className="grid items-center gap-4 border-b border-[hsl(var(--border))] py-8 transition-colors hover:bg-[hsl(var(--muted))] sm:grid-cols-[11rem_1fr_auto] sm:gap-10 sm:px-2" data-testid={`link-home-${program.testId}`}>
                  <img src={program.logo} alt={program.alt} width={program.width} height={program.height} className="h-14 w-auto max-w-[11rem] object-contain object-left" />
                  <span>
                    <span className="block text-sm font-semibold text-[hsl(var(--primary))]">{program.kicker}</span>
                    <span className="font-display mt-1 block text-3xl font-medium tracking-[-.02em]">{program.title}</span>
                    <span className="mt-2 block max-w-xl leading-relaxed text-[hsl(var(--muted-foreground))]">{program.text}</span>
                  </span>
                  <span className="text-sm font-semibold underline decoration-[hsl(var(--border))] underline-offset-4">See the team</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="sponsorship" className="border-t border-[hsl(var(--border))] py-16 sm:py-24" aria-labelledby="sponsor-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <h2 id="sponsor-title" className="font-display text-4xl font-medium leading-tight tracking-[-.03em] sm:text-5xl">Hack Club holds the books.</h2>
            <div>
              <p className="text-lg leading-relaxed" data-testid="text-legal-status">{legalStatus}</p>
              <p className="mt-4 leading-relaxed text-[hsl(var(--muted-foreground))]">Students run the teams. Fiscal sponsorship is not an endorsement. We are not a Hack Club chapter.</p>
              <p className="mt-6 text-sm">
                <a href={fiscalSponsorshipUrl} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">Hack Club fiscal sponsorship</a>
                <span className="px-2 text-[hsl(var(--muted-foreground))]">/</span>
                <a href={hcbOrgUrl} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">FutureMinds on Hack Club Bank</a>
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] py-16 sm:py-24" aria-labelledby="officers-title">
          <div className="section-wrap grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 id="officers-title" className="font-display text-4xl font-medium tracking-[-.03em]">Adult officers</h2>
              <p className="mt-4 max-w-md leading-relaxed text-[hsl(var(--muted-foreground))]">Open to students in grades 6–12. Participation is free or low-cost, funded by sponsors and donations.</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2" data-testid="text-adult-officer">
              {adultOfficers.map((officer) => (
                <li key={officer.name} className="border-t border-[hsl(var(--foreground))] pt-4">
                  <p className="font-display text-3xl font-medium">{officer.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sponsors" className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-4xl font-medium tracking-[-.03em]">Bioenno Power</h2>
                <p className="mt-3 max-w-xl text-[hsl(var(--muted-foreground))]">Bioenno Power backs the workshop. The mark links to them.</p>
              </div>
              <Link href="/sponsors" className="text-sm font-semibold underline underline-offset-4" data-testid="link-home-sponsors">Why sponsor us</Link>
            </div>
            <div className="mt-8">
              <SponsorList />
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
