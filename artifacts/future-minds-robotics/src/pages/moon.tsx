import { MoonPower } from '@/components/moon-power';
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
              <h1 className="font-display mt-4 text-balance text-5xl font-bold leading-[.9] tracking-[-.06em] sm:text-7xl">Power, stored for the long night.</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">We participate in the NASA Moon Base Challenge. Of the six topics, we chose the first: Power Generation and Storage. Season in progress.</p>
              <p className="mt-4 text-sm">
                We participate in this contest.{' '}
                <a href="https://moonbasechallenge.org" target="_blank" rel="noreferrer" className="font-semibold underline decoration-[hsl(var(--foreground))] underline-offset-4" data-testid="link-official-moon-base">Moon Base Challenge site</a>
              </p>
            </div>
            <MoonPower />
          </div>
        </section>
        <section className="paper-grid py-20 sm:py-28">
          <div className="section-wrap">
            <p className="eyebrow mb-5 text-[hsl(var(--primary))]">The six topics</p>
            <h2 className="font-display max-w-3xl text-4xl font-bold tracking-[-.05em] sm:text-6xl">Move the sun. Watch the base keep the lights on.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">The panel tracks your cursor. Generation climbs while the sun is up, and storage carries the habitat after it drops. This is a model on our site, not a claim that NASA endorsed the drawing.</p>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic, index) => (
                <li key={topic.name} className={`rounded-[1.4rem] border-2 border-[hsl(var(--foreground))] p-5 shadow-[5px_5px_0_hsl(var(--foreground))] ${topic.ours ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'bg-[hsl(var(--card))]'}`}>
                  <p className="font-mono-custom text-[10px] tracking-[.14em]">0{index + 1}{topic.ours ? ' / OUR TOPIC' : ''}</p>
                  <p className="mt-6 font-display text-2xl font-bold tracking-[-.04em]">{topic.name}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 font-mono-custom text-[10px] tracking-[.14em]" data-testid="text-status-moon-base">SEASON IN PROGRESS</p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
