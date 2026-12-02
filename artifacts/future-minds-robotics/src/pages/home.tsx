import { ArrowUpRight, HeartHandshake, MessageCircle, MoveRight, Sparkles } from 'lucide-react';
import { Link } from 'wouter';
import arcLogo from '@/assets/programs/american-rocketry-challenge.png';
import fllLogo from '@/assets/programs/first-lego-league-challenge.png';
import moonLogo from '@/assets/programs/moon-base-challenge.png';
import hackClubLogo from '@/assets/hack-club-logo.svg';
import somayahPhoto from '@/assets/somayah.png';
import { SectionHeading } from '@/components/section-heading';
import { SiteFrame, useContact } from '@/components/site-frame';
import hassanPhoto from '/profile.jpg';
import { contactEmail, donateUrl, heroFiscalLine, placeLine, sponsorshipDocumentUrl } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

const programs = [
  { href: '/first-lego-league', competitionUrl: 'https://www.firstlegoleague.org/', kicker: 'Team 62281 · since 2023', title: 'FIRST LEGO League', text: 'Team 62281, since 2023. High school mentors and grades 4–8 build a LEGO robot and take it to competition.', testId: 'fll', logo: fllLogo, alt: 'FIRST LEGO League Challenge logo', short: 'FLL' },
  { href: '/moon-base', competitionUrl: 'https://moonbasechallenge.org/', kicker: '2026–27 · High School', title: 'Moon Base', text: 'The NASA Moon Base Challenge asks high school teams to solve one of six problems for a base on the Moon. This team is in the 2026–27 High School Division.', testId: 'moon', logo: moonLogo, alt: 'NASA Moon Base Challenge logo', short: 'Moon Base' },
  { href: '/arc', competitionUrl: 'https://www.rocketcontest.org/', kicker: '2027 · Monroe Township', title: 'American Rocketry Challenge', text: 'Students design, build, and fly a model rocket to a target altitude and flight time.', testId: 'arc', logo: arcLogo, alt: 'American Rocketry Challenge logo', short: 'ARC' },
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
          <div className="section-wrap grid items-center gap-10 sm:grid-cols-[auto_1fr] sm:gap-x-20 lg:gap-x-28">
            <a href="https://hackclub.com" target="_blank" rel="noreferrer" data-testid="link-hack-club">
              <img src={hackClubLogo} alt="Hack Club logo" width={280} height={158} className="h-auto w-64 sm:w-80" />
            </a>
            <div>
              <h2 id="sponsor-title" className="font-display text-balance text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-5xl">Fiscal sponsorship.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed" data-testid="text-legal-status">FutureMinds Robotics is a fiscally sponsored nonprofit organization through Hack Club. The Hack Foundation (Hack Club Bank) is a 501(c){'\u2060'}(3), EIN 81-2908499. Donations are made to The Hack Foundation for the benefit of FutureMinds Robotics.</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Fiscal sponsorship is not an endorsement. We are not a Hack Club chapter.</p>
              <p className="mt-4 text-sm">
                <a href={sponsorshipDocumentUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-[hsl(var(--primary))] underline-offset-4" data-testid="link-fiscal-agreement">Official fiscal sponsorship agreement</a>
              </p>
            </div>
          </div>
        </section>

        <section id="programs" className="bg-[hsl(var(--foreground))] py-24 text-[hsl(var(--card))] sm:py-32" aria-labelledby="programs-title">
          <div className="section-wrap">
            <p className="eyebrow mb-5 text-[hsl(var(--secondary))]">02 / The teams</p>
            <h2 id="programs-title" className="font-display max-w-3xl text-balance text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">Three teams. <span className="text-[hsl(var(--secondary))]">One organization.</span></h2>
            <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
              {programs.map((program) => (
                <article key={program.href} className="flex h-full flex-col rounded-[1.7rem] border border-[hsl(var(--card)/.2)] bg-[hsl(var(--card)/.07)] p-7" data-testid={`card-home-${program.testId}`}>
                  <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--secondary))]">{program.kicker}</p>
                  <span className="mt-8 inline-flex min-h-16 items-center gap-3">
                    <img src={program.logo} alt={program.alt} className="h-12 w-auto max-w-[120px] shrink-0 rounded-md bg-[hsl(var(--card))] object-contain p-1" />
                    <h3 className="font-display text-3xl font-bold tracking-[-.04em]">{program.title}</h3>
                  </span>
                  <p className="mt-3 max-w-md leading-relaxed text-[hsl(var(--card)/.7)]">{program.text}</p>
                  <div className="mt-auto flex flex-col items-start gap-3 pt-8 text-sm font-semibold">
                    <Link href={program.href} className="inline-flex items-center gap-2 text-[hsl(var(--secondary))] underline-offset-4 hover:underline" data-testid={`link-home-${program.testId}`}>See the team <ArrowUpRight size={16} /></Link>
                    <a href={program.competitionUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[hsl(var(--secondary))] underline-offset-4 hover:underline" data-testid={`link-competition-${program.testId}`}>See the competition <ArrowUpRight size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="paper-grid py-24 sm:py-32" aria-labelledby="officers-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow mb-5 text-[hsl(var(--primary))]">03 / Adults</p>
              <h2 id="officers-title" className="font-display text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">Adult officers</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Adult officers are the adults responsible for the organization.</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2" data-testid="text-adult-officer">
              <li className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))]">
                <img src={somayahPhoto} alt="Somayah E." width={495} height={495} className="mb-4 h-32 w-32 object-contain" />
                <p className="font-display text-3xl font-bold tracking-[-.05em]">Somayah E.</p>
                <a href="https://www.linkedin.com/in/somayah-elsamra-mpa-9877201b7/" target="_blank" rel="noreferrer" className="mt-4 inline-block font-semibold underline decoration-[hsl(var(--foreground))] underline-offset-4" data-testid="link-somayah-linkedin">LinkedIn</a>
              </li>
              <li className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))]">
                <p className="font-display text-3xl font-bold tracking-[-.05em]">Ahmed Z.</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="about" className="bg-[hsl(var(--background))] py-24 sm:py-32">
          <div className="section-wrap">
            <SectionHeading eyebrow="05 / About us" title={<>Hassan and <span className="text-[hsl(var(--primary))]">Rayan.</span></>} body="Hassan Zaanoun and Rayan Singer started FutureMinds Robotics." />
            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))] sm:p-10">
                <div className="flex items-start justify-between">
                  <a href="https://www.linkedin.com/in/hassanhfr/" target="_blank" rel="noreferrer" aria-label="View Hassan Zaanoun on LinkedIn" className="block overflow-hidden rounded-2xl border-2 border-[hsl(var(--foreground))] shadow-[4px_4px_0_hsl(var(--foreground))]">
                    <img src={hassanPhoto} alt="Hassan Zaanoun" className="h-24 w-24 object-cover" />
                  </a>
                  <span className="font-mono-custom text-[10px] tracking-[.14em]">FOUNDING TEAM / 01</span>
                </div>
                <div className="mt-16">
                  <p className="eyebrow text-[hsl(var(--primary))]">Student Founder & Captain</p>
                  <h3 className="mt-3 font-display text-4xl font-bold tracking-[-.06em] sm:text-5xl">Hassan Zaanoun</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-[hsl(var(--foreground)/.72)]">Student at Monroe Township High School. Main coach of FLL team 62281 and founder of FutureMinds Robotics.</p>
                </div>
              </article>
              <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))] sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--accent))] font-display text-2xl font-bold shadow-[4px_4px_0_hsl(var(--foreground))]">RS</span>
                  <span className="font-mono-custom text-[10px] tracking-[.14em]">FOUNDING TEAM / 02</span>
                </div>
                <div className="mt-16">
                  <p className="eyebrow text-[hsl(var(--primary))]">Co-founder</p>
                  <h3 className="mt-3 font-display text-4xl font-bold tracking-[-.06em] sm:text-5xl">Rayan Singer</h3>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[hsl(var(--primary))] py-24 text-[hsl(var(--primary-foreground))] sm:py-32">
          <div className="section-wrap">
            <p className="eyebrow mb-5 text-[hsl(var(--secondary))]">06 / Help</p>
            <h2 className="font-display max-w-3xl text-balance text-5xl font-bold leading-[.92] tracking-[-.07em] sm:text-7xl">Volunteer, donate, or email.</h2>
            <div className="mt-16 grid gap-4 md:grid-cols-3">
              <button type="button" onClick={() => openContact('volunteer')} className="group rounded-[1.7rem] border-2 border-[hsl(var(--primary-foreground)/.3)] p-7 text-left transition-colors hover:bg-[hsl(var(--primary-foreground)/.1)]" data-testid="button-involved-volunteer"><HeartHandshake size={27} /><h3 className="mt-20 font-display text-3xl font-bold tracking-[-.05em]">Volunteer</h3><p className="mt-3 text-sm leading-relaxed opacity-70">Come to a meeting and help.</p></button>
              <a href={donateUrl} target="_blank" rel="noreferrer" className="group rounded-[1.7rem] border-2 border-[hsl(var(--primary-foreground)/.3)] p-7 text-left transition-colors hover:bg-[hsl(var(--primary-foreground)/.1)]" data-testid="link-involved-support"><Sparkles size={27} /><h3 className="mt-20 font-display text-3xl font-bold tracking-[-.05em]">Donate</h3><p className="mt-3 text-sm leading-relaxed opacity-70">Donations go to The Hack Foundation for FutureMinds Robotics.</p></a>
              <button type="button" onClick={() => openContact('contact')} className="group rounded-[1.7rem] border-2 border-[hsl(var(--primary-foreground)/.3)] p-7 text-left transition-colors hover:bg-[hsl(var(--primary-foreground)/.1)]" data-testid="button-involved-connect"><MessageCircle size={27} /><h3 className="mt-20 font-display text-3xl font-bold tracking-[-.05em]">Email</h3><p className="mt-3 text-sm leading-relaxed opacity-70">{contactEmail}</p></button>
            </div>
          </div>
        </section>

        <section id="sponsors" className="bg-[hsl(var(--accent))] py-12 sm:py-16">
          <div className="section-wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
            <h2 className="font-display text-4xl font-bold tracking-[-.05em] sm:text-5xl lg:text-6xl">Our sponsors.</h2>
            <p className="max-w-[16rem] text-base leading-snug sm:text-lg">Our sponsors support the teams.</p>
            <Link href="/sponsors" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[hsl(var(--foreground))] px-5 py-3.5 font-semibold text-[hsl(var(--card))] shadow-[4px_4px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1" data-testid="link-home-sponsors">Check out our sponsors</Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
