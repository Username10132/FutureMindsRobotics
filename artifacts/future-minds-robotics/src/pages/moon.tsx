import { SponsorshipDocument } from '@/components/help-sponsor';
import { MoonPower } from '@/components/moon-power';
import { SponsorList } from '@/components/sponsor-list';
import { SiteFrame } from '@/components/site-frame';
import { useDocumentTitle } from '@/hooks/use-document-title';

const topics = [
  { name: 'Power Generation and Storage', ours: true },
  { name: 'Construction', ours: false },
  { name: 'Life-Support Systems', ours: false },
  { name: 'Surface Mobility', ours: false },
  { name: 'Communications Networks', ours: false },
  { name: 'Astronaut Safety', ours: false },
];

export default function MoonPage() {
  useDocumentTitle('Moon Base · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="noisy relative overflow-hidden bg-[hsl(var(--secondary))] pb-20 pt-32 sm:pt-40">
          <div className="section-wrap grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="font-mono-custom text-[10px] tracking-[.14em]">2026–27 · HIGH SCHOOL DIVISION</p>
              <h1 className="font-display mt-4 text-balance text-[clamp(3.2rem,7vw,5.6rem)] font-bold leading-[.9] tracking-[-.06em]">Power, stored<br /><span className="text-[hsl(var(--primary))]">for the long night.</span></h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">NASA Moon Base Challenge, High School Division, 2026–27. Of the six topics, this team took the first: Power Generation and Storage. Drag the sun. The array turns with it, and the habitat keeps what it can.</p>
              <p className="mt-5">
                <a href="https://moonbasechallenge.org" target="_blank" rel="noreferrer" className="font-semibold underline decoration-[hsl(var(--foreground))] underline-offset-4" data-testid="link-official-moon-base">Moon Base Challenge site</a>
              </p>
            </div>
            <MoonPower />
          </div>
        </section>
        <section className="paper-grid py-20 sm:py-28">
          <div className="section-wrap">
            <p className="eyebrow mb-5 text-[hsl(var(--primary))]">The six topics</p>
            <h2 className="font-display max-w-3xl text-4xl font-bold tracking-[-.05em] sm:text-6xl">Six problems on the Moon. <span className="text-[hsl(var(--primary))]">We took power.</span></h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Season in progress. The drawing is our model of the topic, built for this page.</p>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic, index) => (
                <li key={topic.name} className={`rounded-[1.4rem] border-2 border-[hsl(var(--foreground))] p-5 shadow-[5px_5px_0_hsl(var(--foreground))] ${topic.ours ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'bg-[hsl(var(--card))]'}`}>
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">0{index + 1}{topic.ours ? ' / OUR TOPIC' : ''}</p>
                  <p className="mt-6 font-display text-2xl font-bold tracking-[-.04em]">{topic.name}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 font-mono-custom text-[10px] tracking-[.14em]" data-testid="text-status-moon-base">SEASON IN PROGRESS</p>
            <div className="mt-16">
              <h2 className="font-display text-4xl font-bold tracking-[-.05em]">Sponsors</h2>
              <SponsorList />
            </div>
            <SponsorshipDocument />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
