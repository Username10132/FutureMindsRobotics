import { SiteFrame, useContact } from '@/components/site-frame';
import { SponsorshipDocument } from '@/components/help-sponsor';
import { composeUrl, contactEmail, donateUrl } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';
import hassanPhoto from '/profile.jpg';

const steps = [
  { number: '01', title: 'Pick the problem', text: 'The season has a theme. We choose one piece of it.' },
  { number: '02', title: 'Build and code', text: 'Motors, sensors, and the program that runs them.' },
  { number: '03', title: 'Talk to the judges', text: 'We explain what we built.' },
];

const awards = [
  ['2023', 'Engineering Excellence Award'],
  ['2024', 'Breakthrough Award'],
  ['2025', 'Judges Award'],
];

export default function FllPage() {
  useDocumentTitle('FIRST LEGO League · FutureMinds Robotics');
  const openContact = useContact();
  return (
    <SiteFrame>
      <main>
        <section className="pb-16 pt-28 sm:pb-24 sm:pt-36" aria-labelledby="hero-title">
          <div className="section-wrap grid items-end gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p className="text-sm font-semibold text-[hsl(var(--primary))]">Team 62281 · since 2023 · nonprofit established 2026</p>
              <h1 id="hero-title" className="font-display mt-3 text-5xl font-medium leading-[1.05] tracking-[-.03em] sm:text-6xl">FIRST LEGO League</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">High school students mentor grades 4–8. We build the robot, code it, and take it to competition.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#experience" className="inline-flex rounded-md bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))]" data-testid="link-hero-experience">See the season</a>
                <button type="button" onClick={() => openContact('volunteer')} className="inline-flex rounded-md border border-[hsl(var(--foreground))] px-5 py-3 font-semibold" data-testid="button-hero-volunteer">Volunteer</button>
              </div>
            </div>
            <img src="/workshop.jpg" alt="Students collaborating around a competition robot in a workshop" width={960} height={720} className="aspect-[4/3] w-full rounded-lg object-cover" />
          </div>
        </section>

        <section id="why" className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap grid gap-10 lg:grid-cols-3">
            <div>
              <h2 className="font-display text-3xl font-medium tracking-[-.02em]">The robot</h2>
              <p className="mt-3 leading-relaxed text-[hsl(var(--muted-foreground))]">Motors, sensors, and a program. We test it until the run works. It breaks a lot. We fix it and run the mission again.</p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-medium tracking-[-.02em]">Who shows up</h2>
              <p className="mt-3 leading-relaxed text-[hsl(var(--muted-foreground))]">Grades 4–8. The mentors are in high school. You do not have to know how to code before you show up.</p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-medium tracking-[-.02em]">No experience needed</h2>
              <p className="mt-3 leading-relaxed text-[hsl(var(--muted-foreground))]">We have the parts. You can start on the first day. No coding experience needed.</p>
            </div>
          </div>
        </section>

        <section id="experience" className="border-t border-[hsl(var(--border))] py-16 sm:py-24" aria-labelledby="experience-title">
          <div className="section-wrap">
            <h2 id="experience-title" className="font-display max-w-xl text-4xl font-medium tracking-[-.03em]">What a season looks like</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[hsl(var(--muted-foreground))]">We pick a problem from the season, build something that moves, and tell the judges what we did.</p>
            <ol className="mt-10 grid gap-8 sm:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number}>
                  <p className="text-sm font-semibold text-[hsl(var(--primary))]">{step.number}</p>
                  <h3 className="font-display mt-2 text-2xl font-medium">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-[hsl(var(--muted-foreground))]">{step.text}</p>
                </li>
              ))}
            </ol>
            <button type="button" onClick={() => openContact('contact')} className="mt-10 text-sm font-semibold underline underline-offset-4" data-testid="button-ask-question">Ask a question</button>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div>
              <h2 className="font-display text-4xl font-medium tracking-[-.03em]">DeerWatch, November 2026</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Hassan Zaanoun mentored the team through November 28, 2026. On November 30, 2026 he presented DeerWatch, an AI deer warning sign, to Monroe Township officials.</p>
            </div>
            <dl className="grid grid-cols-2 gap-6 border-t border-[hsl(var(--foreground))] pt-6">
              <div><dt className="text-sm text-[hsl(var(--muted-foreground))]">Grades we teach</dt><dd className="font-display mt-1 text-4xl">4–8</dd></div>
              <div><dt className="text-sm text-[hsl(var(--muted-foreground))]">Our FLL team</dt><dd className="font-display mt-1 text-4xl">62281</dd></div>
            </dl>
          </div>
        </section>

        <section id="team" className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap">
            <h2 className="font-display text-4xl font-medium tracking-[-.03em]">Team 62281</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[hsl(var(--muted-foreground))]">FIRST LEGO League. Season in progress. The awards below are from earlier seasons.</p>
            <p className="mt-8 text-sm font-semibold text-[hsl(var(--primary))]">Awards already listed for earlier seasons</p>
            <ul className="mt-4 grid gap-6 sm:grid-cols-3">
              {awards.map(([year, name]) => (
                <li key={year} className="border-t border-[hsl(var(--foreground))] pt-4">
                  <p className="font-display text-2xl">{year}</p>
                  <p className="mt-1 text-sm leading-snug">{name}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <p><span className="font-semibold">Mentored through Nov 28, 2026.</span> Hassan Zaanoun.</p>
              <p><span className="font-semibold">Nov 30, 2026.</span> DeerWatch, an AI deer warning sign, shown to Monroe Township officials.</p>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap">
            <h2 className="font-display text-4xl font-medium tracking-[-.03em]">Hassan and Rayan</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[hsl(var(--muted-foreground))]">Hassan Zaanoun and Rayan Singer started FutureMinds Robotics.</p>
            <div className="mt-10 grid items-start gap-10 sm:grid-cols-2">
              <article>
                <a href="https://www.linkedin.com/in/hassanhfr/" target="_blank" rel="noreferrer" aria-label="View Hassan Zaanoun on LinkedIn">
                  <img src={hassanPhoto} alt="Hassan Zaanoun" className="h-28 w-28 rounded-lg object-cover" />
                </a>
                <p className="mt-4 text-sm font-semibold text-[hsl(var(--primary))]">Student Founder & Captain</p>
                <h3 className="font-display mt-1 text-3xl font-medium">Hassan Zaanoun</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Student at Monroe Township High School. Main coach of FLL team 62281 and founder of FutureMinds Robotics.</p>
              </article>
              <article>
                <p className="text-sm font-semibold text-[hsl(var(--primary))]">Co-founder</p>
                <h3 className="font-display mt-1 text-3xl font-medium">Rayan Singer</h3>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap">
            <h2 className="font-display text-4xl font-medium tracking-[-.03em]">Volunteer, donate, or email</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => openContact('volunteer')} className="rounded-md border border-[hsl(var(--foreground))] px-5 py-3 font-semibold" data-testid="button-involved-volunteer">Volunteer</button>
              <a href={donateUrl} target="_blank" rel="noreferrer" className="rounded-md border border-[hsl(var(--foreground))] px-5 py-3 font-semibold" data-testid="link-involved-support">Donate</a>
              <button type="button" onClick={() => openContact('contact')} className="rounded-md border border-[hsl(var(--foreground))] px-5 py-3 font-semibold" data-testid="button-involved-connect">Email</button>
            </div>
            <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">{contactEmail}. Donations go to The Hack Foundation for FutureMinds Robotics.</p>
            <a href={composeUrl('FutureMinds Robotics')} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-md bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))]" data-testid="button-closing-contact">Open a channel</a>
            <SponsorshipDocument />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
