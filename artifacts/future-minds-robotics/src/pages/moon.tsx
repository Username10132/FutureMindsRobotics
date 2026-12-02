import { SponsorList } from '@/components/sponsor-list';
import { SiteFrame } from '@/components/site-frame';
import { useDocumentTitle } from '@/hooks/use-document-title';

const topics = [
  { name: 'Power Generation and Storage', note: 'Ways to generate, store, and distribute reliable energy.', ours: true },
  { name: 'Construction', note: 'Structures, materials, and building on the lunar surface.', ours: false },
  { name: 'Life-Support Systems', note: 'Air, water, and the systems that make a stay possible.', ours: false },
  { name: 'Surface Mobility', note: 'Ways for people, robots, and cargo to cross the lunar surface.', ours: false },
  { name: 'Communications Networks', note: 'Networks that keep astronauts, equipment, and Earth in touch.', ours: false },
  { name: 'Astronaut Safety', note: 'Hazards, monitoring, and safer work on the Moon.', ours: false },
];

const steps = [
  { label: 'The paper', text: 'Every team writes a Concept Overview Paper of 5 to 7 pages, not counting the cover and the references. It names the topic, explains the problem and the idea, and includes at least one diagram.' },
  { label: 'The pitch', text: 'Teams selected as finalists also submit a recorded video of up to 10 minutes and a slide deck of up to 15 slides.' },
  { label: 'This season', text: 'The 2026–27 season is in progress.' },
];

export default function MoonPage() {
  useDocumentTitle('Moon Base · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="bg-[hsl(var(--foreground))] pb-16 pt-32 text-[hsl(var(--card))] sm:pb-20 sm:pt-40">
          <div className="section-wrap max-w-3xl">
            <p className="font-mono-custom text-[10px] tracking-[.16em] text-[hsl(var(--secondary))]">2026–27 · HIGH SCHOOL DIVISION</p>
            <h1 className="font-display mt-6 text-balance text-[clamp(3.4rem,7vw,6.2rem)] font-bold leading-[.92] tracking-[-.06em]">Power, stored for the long night.</h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[hsl(var(--card)/.78)] sm:text-xl">NASA Moon Base Challenge, High School Division, 2026–27. Of the six topics, this team took the first: Power Generation and Storage.</p>
            <a href="https://moonbasechallenge.org" target="_blank" rel="noreferrer" className="mt-8 inline-block font-semibold underline decoration-[hsl(var(--secondary))] underline-offset-4" data-testid="link-official-moon-base">Moon Base Challenge site</a>
          </div>
        </section>

        <section className="bg-[hsl(var(--background))] py-20 sm:py-28" aria-labelledby="moon-challenge-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[11rem_minmax(0,42rem)] lg:gap-16">
            <p className="eyebrow text-[hsl(var(--primary))]">The competition</p>
            <div>
              <h2 id="moon-challenge-title" className="font-display text-4xl font-bold leading-[1] tracking-[-.05em] sm:text-5xl">What the NASA Moon Base Challenge is.</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed">
                <p>The NASA Moon Base Challenge is a student competition. Students design an idea for one part of a base on the Moon. Through the Artemis program, NASA is working toward a lasting stay there: a place where astronauts can live and work, do research, test new technology in a harsh environment, and prepare for travel farther into space.</p>
                <p>High school students and college students compete in separate divisions. This team is in the High School Division for 2026–27. That division is for students in grades 9–12 who have not graduated. A team is two to five students, with one adult coach. The team chooses one of six topics.</p>
                <p>This team chose Power Generation and Storage. That topic covers ways to generate, store, and distribute reliable energy so the base can keep running. On the Moon, light and dark each last about two weeks.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--card))] py-20 sm:py-28" aria-labelledby="moon-entry-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[11rem_minmax(0,42rem)] lg:gap-16">
            <p className="eyebrow text-[hsl(var(--primary))]">What teams turn in</p>
            <div>
              <h2 id="moon-entry-title" className="font-display text-4xl font-bold leading-[1] tracking-[-.05em] sm:text-5xl">A paper, and a pitch for finalists.</h2>
              <ol className="mt-10 divide-y divide-[hsl(var(--foreground)/.12)] border-y border-[hsl(var(--foreground)/.12)]">
                {steps.map((step, index) => (
                  <li key={step.label} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8">
                    <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--primary))]">0{index + 1} / {step.label.toUpperCase()}</p>
                    <p className="text-base leading-relaxed">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-[hsl(var(--background))] py-20 sm:py-28" aria-labelledby="moon-topics-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[11rem_minmax(0,42rem)] lg:gap-16">
            <p className="eyebrow text-[hsl(var(--primary))]">Six topics</p>
            <div>
              <h2 id="moon-topics-title" className="font-display text-4xl font-bold leading-[1] tracking-[-.05em] sm:text-5xl">One topic per team.</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">These are the six topics in the challenge. This team took the first.</p>
              <ol className="mt-8">
                {topics.map((topic, index) => (
                  <li key={topic.name} className={`border-t border-[hsl(var(--foreground)/.12)] py-5 last:border-b ${topic.ours ? 'border-l-4 border-l-[hsl(var(--primary))] pl-5' : 'pl-6'}`}>
                    <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--primary))]">0{index + 1}{topic.ours ? ' / OUR TOPIC' : ''}</p>
                    <p className="mt-2 font-display text-2xl font-bold tracking-[-.04em]">{topic.name}</p>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{topic.note}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8 font-mono-custom text-[10px] tracking-[.14em]" data-testid="text-status-moon-base">SEASON IN PROGRESS</p>
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--card))] py-16 sm:py-20">
          <div className="section-wrap">
            <h2 className="font-display text-3xl font-bold tracking-[-.05em]">Sponsors</h2>
            <div className="mt-8">
              <SponsorList />
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
