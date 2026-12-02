import { ArrowUpRight, MoveRight } from 'lucide-react';
import { Link } from 'wouter';
import arcLogo from '@/assets/programs/american-rocketry-challenge.png';
import fllLogo from '@/assets/programs/first-lego-league-challenge.png';
import moonLogo from '@/assets/programs/moon-base-challenge.png';
import { SponsorList } from '@/components/sponsor-list';
import { SiteFrame, useContact } from '@/components/site-frame';
import { adultOfficers, fiscalSponsorshipUrl, hcbOrgUrl, heroFiscalLine, legalStatus, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

const programs = [
  { href: '/first-lego-league', kicker: 'Team 62281 · since 2023', title: 'FIRST LEGO League', text: 'High school mentors and grades 4–8. A season of building, explaining, and trying the run again.', testId: 'fll', shift: '', logo: fllLogo, alt: 'FIRST LEGO League Challenge logo', short: 'FLL' },
  { href: '/moon-base', kicker: '2026–27 · High School', title: 'Moon Base', text: 'Power Generation and Storage, the first of the six NASA topics. The array follows the sun.', testId: 'moon', shift: 'lg:mt-10', logo: moonLogo, alt: 'NASA Moon Base Challenge logo', short: 'Moon Base' },
  { href: '/arc', kicker: '2027 · Monroe Township', title: 'American Rocketry Challenge', text: 'Five students from Monroe Township.', testId: 'arc', shift: 'lg:mt-20', logo: arcLogo, alt: 'American Rocketry Challenge logo', short: 'ARC' },
];

export default function Home() {
  useDocumentTitle('FutureMinds Robotics');
  const openContact = useContact();
  return (
    <SiteFrame>
      <main>
        <section className="noisy relative overflow-hidden bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pb-20 sm:pt-40" aria-labelledby="hero-title">
          <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="pointer-events-none absolute -right-20 top-20 h-[450px] w-[450px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="section-wrap relative grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-4">
            <div className="max-w-2xl">
              <p className="mb-7 font-mono-custom text-[10px] font-medium tracking-[.14em]">{placeLine.toUpperCase()} · STUDENT STEM NONPROFIT</p>
              <h1 id="hero-title" className="font-display text-balance text-[clamp(3.7rem,8vw,7.2rem)] font-bold leading-[.86] tracking-[-.08em]">FutureMinds<br /><span className="text-[hsl(var(--primary))]">Robotics.</span></h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed sm:text-xl">Students in {placeLine} build, compete, and lead. Three teams share one workshop.</p>
              <p className="mt-5 max-w-xl text-base leading-relaxed" data-testid="text-fiscal-hero">{heroFiscalLine}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#programs" className="group inline-flex items-center gap-3 rounded-full bg-[hsl(var(--foreground))] px-5 py-3.5 font-semibold text-[hsl(var(--card))] shadow-[4px_4px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1">See the teams <MoveRight size={18} className="transition-transform group-hover:translate-x-1" /></a>
                <button type="button" onClick={() => openContact('contact')} className="inline-flex items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] px-5 py-3 font-semibold transition-colors hover:bg-[hsl(var(--foreground)/.08)]" data-testid="button-home-contact">Contact the team <ArrowUpRight size={17} /></button>
              </div>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[520px]">
              <div className="pointer-events-none hero-orbit absolute inset-[8%] rounded-full border border-dashed border-[hsl(var(--primary)/.4)]" aria-hidden="true" />
              <div className="pointer-events-none hero-orbit absolute inset-[20%] rounded-full border border-[hsl(var(--foreground)/.18)]" style={{ animationDelay: '-6s' }} aria-hidden="true" />
              {programs.map((program) => (
                <Link key={program.href} href={program.href} className={`absolute flex items-center gap-2 rounded-[1.2rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 shadow-[5px_5px_0_hsl(var(--foreground))] ${program.testId === 'fll' ? 'float-slow left-[2%] top-[18%]' : program.testId === 'moon' ? 'float-slower right-[0%] top-[8%]' : 'float-slow bottom-[18%] left-[18%]'}`} data-testid={`link-mark-${program.testId}`}>
                  <img src={program.logo} alt={program.alt} className="h-10 w-auto max-w-[92px] object-contain" />
                  <span className="font-display text-lg font-bold tracking-[-.04em]">{program.short}</span>
                </Link>
              ))}
              <p className="pointer-events-none absolute bottom-[8%] right-[4%] font-mono-custom text-[10px] tracking-[.12em] text-[hsl(var(--foreground)/.58)]">THREE TEAMS / ONE WORKSHOP</p>
            </div>
          </div>
          <div className="mt-10 overflow-hidden border-y-2 border-[hsl(var(--foreground)/.15)] py-4">
            <div className="flex w-max animate-[marquee_28s_linear_infinite]">
              {[0, 1].map((copy) => (
                <p key={copy} className="flex min-w-[100vw] shrink-0 items-center justify-around gap-8 px-4 font-mono-custom text-[10px] tracking-[.16em]">
                  <span>LEGO LEAGUE</span><span aria-hidden="true">✦</span><span>MOON BASE</span><span aria-hidden="true">✦</span><span>ROCKETRY</span><span aria-hidden="true">✦</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="sponsorship" className="paper-grid py-24 sm:py-32" aria-labelledby="sponsor-title">
          <div className="section-wrap grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="eyebrow mb-5 text-[hsl(var(--primary))]">01 / The money</p>
              <h2 id="sponsor-title" className="font-display text-balance text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">Hack Club holds the books. <span className="text-[hsl(var(--primary))]">We hold the wrenches.</span></h2>
            </div>
            <div className="grid gap-4">
              <p className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-6 text-lg leading-relaxed shadow-[6px_6px_0_hsl(var(--foreground))]" data-testid="text-legal-status">{legalStatus}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--primary))] p-6 text-[hsl(var(--primary-foreground))] shadow-[6px_6px_0_hsl(var(--foreground))]">
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">HACK CLUB BANK</p>
                  <p className="mt-6 font-display text-2xl font-bold tracking-[-.04em]">Receipts, donations, the 501(c)(3).</p>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">Donations are made to The Hack Foundation for the benefit of FutureMinds Robotics.</p>
                </article>
                <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--accent))] p-6 shadow-[6px_6px_0_hsl(var(--foreground))]">
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">OUR SEASON</p>
                  <p className="mt-6 font-display text-2xl font-bold tracking-[-.04em]">Students run the teams.</p>
                  <p className="mt-3 text-sm leading-relaxed">Fiscal sponsorship is not an endorsement. We are not a Hack Club chapter.</p>
                </article>
              </div>
              <p className="text-sm">
                <a href={fiscalSponsorshipUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-[hsl(var(--primary))] underline-offset-4">Hack Club fiscal sponsorship</a>
                {' · '}
                <a href={hcbOrgUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-[hsl(var(--primary))] underline-offset-4">FutureMinds on Hack Club Bank</a>
              </p>
            </div>
          </div>
        </section>

        <section id="programs" className="bg-[hsl(var(--foreground))] py-24 text-[hsl(var(--card))] sm:py-32" aria-labelledby="programs-title">
          <div className="section-wrap">
            <p className="eyebrow mb-5 text-[hsl(var(--secondary))]">02 / The teams</p>
            <h2 id="programs-title" className="font-display max-w-3xl text-balance text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">Three teams. <span className="text-[hsl(var(--secondary))]">One loud room.</span></h2>
            <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:items-start">
              {programs.map((program) => (
                <Link key={program.href} href={program.href} className={`group flex flex-col rounded-[1.7rem] border border-[hsl(var(--card)/.2)] bg-[hsl(var(--card)/.07)] p-7 transition-transform hover:-translate-y-2 ${program.shift}`} data-testid={`link-home-${program.testId}`}>
                  <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--secondary))]">{program.kicker}</p>
                  <span className="mt-8 inline-flex items-center gap-3">
                    <img src={program.logo} alt={program.alt} className="h-12 w-auto max-w-[120px] rounded-md bg-[hsl(var(--card))] object-contain p-1" />
                    <h3 className="font-display text-3xl font-bold tracking-[-.04em]">{program.title}</h3>
                  </span>
                  <p className="mt-3 max-w-md leading-relaxed text-[hsl(var(--card)/.7)]">{program.text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--secondary))]">See the team <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="paper-grid py-24 sm:py-32" aria-labelledby="officers-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow mb-5 text-[hsl(var(--primary))]">03 / Adults</p>
              <h2 id="officers-title" className="font-display text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">Adult officers</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Open to students in grades 6–12. Participation is free or low-cost, funded by sponsors and donations.</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2" data-testid="text-adult-officer">
              {adultOfficers.map((officer, index) => (
                <li key={officer.name} className={`rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))] ${index === 0 ? 'bg-[hsl(var(--secondary))]' : 'bg-[hsl(var(--card))]'}`}>
                  <p className="font-display text-3xl font-bold tracking-[-.05em]">{officer.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sponsors" className="bg-[hsl(var(--accent))] py-20 sm:py-28">
          <div className="section-wrap">
            <p className="eyebrow mb-5">04 / Sponsors</p>
            <h2 className="font-display text-4xl font-bold tracking-[-.05em] sm:text-6xl">Bioenno Power.</h2>
            <div className="mt-10">
              <SponsorList />
            </div>
            <Link href="/sponsors" className="mt-8 inline-flex items-center gap-2 font-semibold" data-testid="link-home-sponsors">Sponsors <ArrowUpRight size={16} /></Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
