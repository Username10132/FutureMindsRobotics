import { ArrowUpRight, MoveRight } from 'lucide-react';
import { Link } from 'wouter';
import { SponsorList } from '@/components/sponsor-list';
import { SiteFrame, useContact } from '@/components/site-frame';
import { adultOfficers, fiscalSponsorshipUrl, hcbOrgUrl, heroFiscalLine, legalStatus, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

const programs = [
  { href: '/first-lego-league', kicker: 'Team 62281', title: 'FIRST LEGO League', text: 'The original workshop page. Mentors, the robot, and three seasons of awards already on the books.', testId: 'fll' },
  { href: '/moon-base', kicker: '2026–27 · High School', title: 'Moon Base', text: 'Power Generation and Storage, the first of the six topics. Move the sun on the page.', testId: 'moon' },
  { href: '/arc', kicker: '2027 · Monroe Township', title: 'American Rocketry Challenge', text: 'Five students. A parent comes with the team, and a parent approves. The rocket follows your cursor.', testId: 'arc' },
  { href: '/shell-eco-marathon', kicker: '2027', title: 'Shell Eco-marathon', text: 'Indianapolis Motor Speedway. Season in progress.', testId: 'shell' },
  { href: '/vex', kicker: 'VEX V5', title: 'VEX Robotics', text: 'We participate. No season or results are posted yet.', testId: 'vex' },
];

export default function Home() {
  useDocumentTitle('FutureMinds Robotics');
  const openContact = useContact();
  return (
    <SiteFrame>
      <main>
        <section className="noisy relative overflow-hidden bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pb-24 sm:pt-40" aria-labelledby="hero-title">
          <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="absolute -right-20 top-20 h-[450px] w-[450px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="section-wrap relative">
            <p className="mb-6 font-mono-custom text-[10px] font-medium tracking-[.14em]">{placeLine.toUpperCase()} · STUDENT STEM NONPROFIT</p>
            <h1 id="hero-title" className="font-display max-w-4xl text-balance text-[clamp(3.4rem,8vw,7rem)] font-bold leading-[.86] tracking-[-.07em]">FutureMinds<br />Robotics.</h1>
            <p className="mt-8 max-w-xl text-xl leading-snug">A New Jersey nonprofit youth STEM program where students build, compete, and lead.</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed" data-testid="text-fiscal-hero">{heroFiscalLine}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#sponsorship" className="group inline-flex items-center gap-3 rounded-full bg-[hsl(var(--foreground))] px-5 py-3.5 font-semibold text-[hsl(var(--card))] shadow-[4px_4px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1">How the money works <MoveRight size={18} className="transition-transform group-hover:translate-x-1" /></a>
              <button type="button" onClick={() => openContact('contact')} className="inline-flex items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] px-5 py-3 font-semibold transition-colors hover:bg-[hsl(var(--foreground)/.08)]">Contact the team <ArrowUpRight size={17} /></button>
            </div>
          </div>
          <div className="mt-14 overflow-hidden border-y-2 border-[hsl(var(--foreground)/.15)] py-4">
            <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10 font-mono-custom text-[10px] tracking-[.16em]">
              <span>FLL · MOON BASE · SHELL · VEX · ARC</span><span>✦</span><span>ONE ORGANIZATION, MORE THAN ONE TEAM</span><span>✦</span><span>FLL · MOON BASE · SHELL · VEX · ARC</span><span>✦</span><span>ONE ORGANIZATION, MORE THAN ONE TEAM</span>
            </div>
          </div>
        </section>

        <section id="sponsorship" className="paper-grid py-24 sm:py-32" aria-labelledby="sponsor-title">
          <div className="section-wrap grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="eyebrow mb-5 text-[hsl(var(--primary))]">01 / Fiscal sponsorship</p>
              <h2 id="sponsor-title" className="font-display text-balance text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">Hack Club holds the nonprofit. <span className="text-[hsl(var(--primary))]">We run the teams.</span></h2>
            </div>
            <div className="grid gap-4">
              <p className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-6 text-lg leading-relaxed shadow-[6px_6px_0_hsl(var(--foreground))]" data-testid="text-legal-status">{legalStatus}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--primary))] p-6 text-[hsl(var(--primary-foreground))] shadow-[6px_6px_0_hsl(var(--foreground))]">
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">WHAT THEY DO</p>
                  <p className="mt-6 font-display text-2xl font-bold tracking-[-.04em]">The books, the receipts, the 501(c)(3).</p>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">Hack Club Bank keeps the money and the paperwork. Donations are made to The Hack Foundation for us.</p>
                </article>
                <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--accent))] p-6 shadow-[6px_6px_0_hsl(var(--foreground))]">
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">WHAT THEY DON’T DO</p>
                  <p className="mt-6 font-display text-2xl font-bold tracking-[-.04em]">They don’t run our season.</p>
                  <p className="mt-3 text-sm leading-relaxed">This is fiscal sponsorship. It is not an endorsement of our teams, and we are not a Hack Club chapter.</p>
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
            <h2 id="programs-title" className="font-display max-w-3xl text-balance text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">The rocket team is one card. <span className="text-[hsl(var(--secondary))]">Not the whole org.</span></h2>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {programs.map((program) => (
                <Link key={program.href} href={program.href} className="group rounded-[1.7rem] border border-[hsl(var(--card)/.2)] bg-[hsl(var(--card)/.07)] p-7 transition-transform hover:-translate-y-1" data-testid={`link-home-${program.testId}`}>
                  <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--secondary))]">{program.kicker}</p>
                  <h3 className="mt-8 font-display text-3xl font-bold tracking-[-.04em]">{program.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-[hsl(var(--card)/.7)]">{program.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--secondary))]">Open the tab <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="paper-grid py-24 sm:py-32" aria-labelledby="officers-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow mb-5 text-[hsl(var(--primary))]">03 / Adult officers</p>
              <h2 id="officers-title" className="font-display text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">Two parents. <span className="text-[hsl(var(--primary))]">No photos.</span></h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Open to students in grades 6–12. Participation is free or low-cost, funded by sponsors and donations.</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2" data-testid="text-adult-officer">
              {adultOfficers.map((officer, index) => (
                <li key={officer.name} className={`rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))] ${index === 0 ? 'bg-[hsl(var(--secondary))]' : 'bg-[hsl(var(--card))]'}`}>
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">ADULT OFFICER / 0{index + 1}</p>
                  <p className="mt-12 font-display text-3xl font-bold tracking-[-.05em]">{officer.name}</p>
                  <p className="mt-3 text-sm leading-relaxed">{officer.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sponsors" className="bg-[hsl(var(--accent))] py-20 sm:py-28">
          <div className="section-wrap">
            <p className="eyebrow mb-5">04 / Sponsors</p>
            <h2 className="font-display text-4xl font-bold tracking-[-.05em] sm:text-6xl">Bioenno Power is first on the wall.</h2>
            <div className="mt-10">
              <SponsorList />
            </div>
            <Link href="/sponsors" className="mt-8 inline-flex items-center gap-2 font-semibold" data-testid="link-home-sponsors">Sponsors page <ArrowUpRight size={16} /></Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
