import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Code2,
  Cpu,
  HeartHandshake,
  Lightbulb,
  MessageCircle,
  MoveRight,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  UsersRound,
  Wrench,
} from 'lucide-react';
import { ChasingRobot } from '@/components/chasing-robot';
import { SectionHeading } from '@/components/section-heading';
import { SponsorshipDocument } from '@/components/help-sponsor';
import { SiteFrame, useContact } from '@/components/site-frame';
import { composeUrl, contactEmail, donateUrl } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';
import hassanPhoto from '/profile.jpg';
import workshopImage from '../../attached_assets/robotics-workshop.jpg';

export default function FllPage() {
  useDocumentTitle('FIRST LEGO League · FutureMinds Robotics');
  const openContact = useContact();
  return (
    <SiteFrame>
      <ChasingRobot />
      <main>
        <section className="noisy relative overflow-hidden bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pb-20 sm:pt-40" aria-labelledby="hero-title">
          <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="pointer-events-none absolute -right-20 top-20 h-[450px] w-[450px] rounded-full border border-[hsl(var(--foreground)/.12)]" />
          <div className="section-wrap relative grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-4">
            <div className="max-w-2xl">
              <div className="mb-7 flex items-center gap-3 font-mono-custom text-[10px] font-medium tracking-[.12em]"><span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />TEAM 62281 SINCE 2023 · NONPROFIT ESTABLISHED 2026</div>
              <h1 id="hero-title" className="font-display text-balance text-[clamp(3.7rem,9vw,7.8rem)] font-bold leading-[.86] tracking-[-.08em]">Team 62281.<br /><span className="text-[hsl(var(--primary))]">Since 2023.</span></h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-[hsl(var(--foreground)/.78)] sm:text-xl">High school students mentor grades 4–8. We build the robot, code it, and take it to competition.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#experience" className="group inline-flex items-center gap-3 rounded-full bg-[hsl(var(--foreground))] px-5 py-3.5 font-semibold text-[hsl(var(--card))] shadow-[4px_4px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1" data-testid="link-hero-experience">See the season <MoveRight size={18} className="transition-transform group-hover:translate-x-1" /></a>
                <button type="button" onClick={() => openContact('volunteer')} className="inline-flex items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] px-5 py-3 font-semibold transition-colors hover:bg-[hsl(var(--foreground)/.1)]" data-testid="button-hero-volunteer">Volunteer <ArrowUpRight size={17} /></button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <a href="#why" className="nav-link" data-testid="link-nav-why">Why it matters</a>
                <a href="#experience" className="nav-link" data-testid="link-nav-experience">The experience</a>
                <a href="#team" className="nav-link" data-testid="link-nav-team">Team 62281</a>
                <a href="#about" className="nav-link" data-testid="link-nav-about">About us</a>
              </div>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden="true">
              <div className="hero-orbit absolute inset-[8%] rounded-full border border-dashed border-[hsl(var(--primary)/.35)]" />
              <div className="hero-orbit absolute inset-[17%] rounded-full border border-[hsl(var(--secondary)/.65)]" style={{ animationDelay: '-5s' }} />
              <span className="float-slow absolute left-[8%] top-[24%] h-4 w-4 rounded-sm bg-[hsl(var(--accent))] shadow-[3px_3px_0_hsl(var(--foreground))]" />
              <span className="float-slower absolute right-[12%] top-[13%] h-6 w-6 rotate-12 rounded-full border-4 border-[hsl(var(--foreground))]" />
              <span className="float-slow absolute bottom-[18%] left-[17%] h-5 w-5 rotate-45 bg-[hsl(var(--primary))]" />
              <div className="absolute bottom-[9%] right-[2%] font-mono-custom text-[10px] tracking-[.12em] text-[hsl(var(--foreground)/.58)]">POINT + MOVE / DRIVE BASE</div>
            </div>
          </div>
          <div className="mt-10 overflow-hidden border-y-2 border-[hsl(var(--foreground)/.15)] py-4">
            <div className="flex w-max animate-[marquee_24s_linear_infinite] gap-10 font-mono-custom text-[10px] tracking-[.16em] text-[hsl(var(--foreground)/.7)]"><span>TEAM 62281</span><span>✦</span><span>FIRST LEGO LEAGUE</span><span>✦</span><span>TEAM 62281</span><span>✦</span><span>FIRST LEGO LEAGUE</span><span>✦</span><span>TEAM 62281</span></div>
          </div>
        </section>

        <section id="why" className="paper-grid relative py-24 sm:py-32" aria-labelledby="why-title">
          <div className="section-wrap grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <SectionHeading eyebrow="01 / What we do" title={<>We meet and <span className="text-[hsl(var(--primary))]">build the robot.</span></>} body="It breaks a lot. We fix it and run the mission again. You do not have to know how to code before you show up." />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--primary))] p-7 text-[hsl(var(--primary-foreground))] shadow-[6px_6px_0_hsl(var(--foreground))]">
                <Lightbulb size={27} strokeWidth={1.7} />
                <p className="mt-16 font-display text-3xl font-bold leading-none tracking-[-.05em]">The robot</p>
                <p className="mt-4 text-sm leading-relaxed opacity-80">Motors, sensors, and a program. We test it until the run works.</p>
              </div>
              <div className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))]">
                <UsersRound size={27} strokeWidth={1.7} />
                <p className="mt-16 font-display text-3xl font-bold leading-none tracking-[-.05em]">Who shows up</p>
                <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Grades 4–8. The mentors are in high school.</p>
              </div>
              <div className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--accent))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))] sm:col-span-2 sm:flex sm:items-end sm:justify-between">
                <div><Wrench size={27} strokeWidth={1.7} /><p className="mt-10 font-display text-3xl font-bold leading-none tracking-[-.05em]">No experience needed</p></div>
                <p className="mt-5 max-w-xs text-sm leading-relaxed sm:mt-0">We have the parts. You can start on the first day.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="bg-[hsl(var(--foreground))] py-24 text-[hsl(var(--card))] sm:py-32" aria-labelledby="experience-title">
          <div className="section-wrap">
            <SectionHeading light eyebrow="02 / The season" title={<>What a season <span className="text-[hsl(var(--secondary))]">looks like.</span></>} body="We pick a problem from the season, build something that moves, and tell the judges what we did." />
            <div className="mt-16 grid gap-3 lg:grid-cols-12">
              {[
                { number: '01', icon: <BookOpen size={22} />, title: 'Pick the problem', text: 'The season has a theme. We choose one piece of it.', className: 'lg:col-span-4' },
                { number: '02', icon: <Code2 size={22} />, title: 'Build and code', text: 'Motors, sensors, and the program that runs them.', className: 'lg:col-span-4 lg:mt-14' },
                { number: '03', icon: <MessageCircle size={22} />, title: 'Talk to the judges', text: 'We explain what we built.', className: 'lg:col-span-4 lg:mt-28' },
              ].map((item) => <article key={item.number} className={`group relative overflow-hidden rounded-[1.7rem] border border-[hsl(var(--card)/.2)] bg-[hsl(var(--card)/.07)] p-7 transition-transform hover:-translate-y-2 ${item.className}`}><div className="flex items-center justify-between text-[hsl(var(--secondary))]"><span className="font-mono-custom text-xs">{item.number} / 03</span>{item.icon}</div><div className="mt-24"><h3 className="font-display text-3xl font-bold tracking-[-.04em]">{item.title}</h3><p className="mt-3 leading-relaxed text-[hsl(var(--card)/.6)]">{item.text}</p></div><ChevronRight className="absolute bottom-7 right-7 opacity-0 transition-opacity group-hover:opacity-100" size={20} /></article>)}
            </div>
            <div className="mt-14 flex flex-col items-start justify-between gap-7 border-t border-[hsl(var(--card)/.18)] pt-7 sm:flex-row sm:items-center">
              <p className="max-w-md text-sm leading-relaxed text-[hsl(var(--card)/.6)]">No coding experience needed. We bring the parts.</p>
              <button type="button" onClick={() => openContact('contact')} className="group inline-flex items-center gap-2 font-semibold text-[hsl(var(--secondary))]" data-testid="button-ask-question">Ask a question <ArrowUpRight size={17} /></button>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[hsl(var(--accent))] py-24 sm:py-32">
          <div className="section-wrap grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] shadow-[8px_8px_0_hsl(var(--foreground))] lg:order-1">
              <img src={workshopImage} alt="Students collaborating around a competition robot in a workshop" className="h-full w-full object-cover" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] px-3 py-2 font-mono-custom text-[10px]"><span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />WORKSHOP</div>
              <button type="button" onClick={() => openContact('contact')} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--card))] transition-transform hover:scale-105" aria-label="Ask about visiting a workshop" data-testid="button-photo-contact"><Play size={17} fill="currentColor" /></button>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading eyebrow="03 / Workshop" title={<>DeerWatch, <span className="text-[hsl(var(--primary))]">November 2026.</span></>} body="Hassan Zaanoun mentored the team through November 28, 2026. On November 30, 2026 he presented DeerWatch, an AI deer warning sign, to Monroe Township officials." />
              <div className="mt-10 grid grid-cols-2 gap-6 border-t-2 border-[hsl(var(--foreground)/.2)] pt-6">
                <div><p className="font-display text-4xl font-bold tracking-[-.06em]">4–8</p><p className="mt-1 font-mono-custom text-[10px] uppercase tracking-[.1em]">Grades we teach</p></div>
                <div><p className="font-display text-4xl font-bold tracking-[-.06em]">62281</p><p className="mt-1 font-mono-custom text-[10px] uppercase tracking-[.1em]">Our FLL team</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="team" className="paper-grid py-24 sm:py-32" aria-labelledby="team-title">
          <div className="section-wrap">
            <SectionHeading eyebrow="04 / Meet the makers" title={<>Team <span className="text-[hsl(var(--primary))]">62281.</span></>} body="FIRST LEGO League. Season in progress. The awards below are from earlier seasons." />
            <div className="mt-14 grid gap-5 md:grid-cols-[1.2fr_.8fr]">
              <div className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))] sm:p-10">
                <div className="flex items-start justify-between"><Trophy size={28} /><span className="font-mono-custom text-[10px] tracking-[.14em]">FIRST LEGO LEAGUE / TEAM 62281</span></div>
                <p className="mt-24 max-w-lg font-display text-4xl font-bold leading-[.95] tracking-[-.06em] sm:text-6xl">Competition team<br />62281.</p>
                <div className="mt-10 flex items-center justify-between border-t border-[hsl(var(--foreground)/.2)] pt-5 text-sm"><span>Competition team</span><span className="font-mono-custom">TEAM 62281</span></div>
                <div className="mt-7 border-t border-[hsl(var(--foreground)/.2)] pt-6">
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">AWARDS ALREADY LISTED FOR EARLIER SEASONS</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div><p className="font-display text-2xl font-bold tracking-[-.05em]">2023</p><p className="mt-1 text-xs leading-snug">Engineering Excellence Award</p></div>
                    <div><p className="font-display text-2xl font-bold tracking-[-.05em]">2024</p><p className="mt-1 text-xs leading-snug">Breakthrough Award</p></div>
                    <div><p className="font-display text-2xl font-bold tracking-[-.05em]">2025</p><p className="mt-1 text-xs leading-snug">Judges Award</p></div>
                  </div>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1">
                <div className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--primary))] p-7 text-[hsl(var(--primary-foreground))] shadow-[6px_6px_0_hsl(var(--foreground))]"><Cpu size={27} /><p className="mt-12 font-display text-2xl font-bold tracking-[-.04em]">Mentored through Nov 28, 2026</p><p className="mt-3 text-sm opacity-75">Hassan Zaanoun.</p></div>
                <div className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))]"><ShieldCheck size={27} /><p className="mt-12 font-display text-2xl font-bold tracking-[-.04em]">Nov 30, 2026</p><p className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">DeerWatch, an AI deer warning sign, shown to Monroe Township officials.</p></div>
              </div>
            </div>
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

        <section className="bg-[hsl(var(--secondary))] py-20 sm:py-28">
          <div className="section-wrap text-center">
            <h2 className="font-display mx-auto max-w-4xl text-balance text-5xl font-bold leading-[.92] tracking-[-.07em] sm:text-7xl">Email the team.</h2>
            <a href={composeUrl('FutureMinds Robotics')} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--foreground))] px-6 py-4 font-semibold text-[hsl(var(--card))] shadow-[5px_5px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1" data-testid="button-closing-contact">Open a channel <Send size={17} /></a>
            <div className="mx-auto mt-8 max-w-xl"><SponsorshipDocument /></div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
