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
        <section className="pb-16 pt-28 sm:pb-24 sm:pt-36">
          <div className="section-wrap grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-[hsl(var(--primary))]">2026–27 · High School Division</p>
              <h1 className="font-display mt-3 text-5xl font-medium leading-[1.05] tracking-[-.03em] sm:text-6xl">Power generation and storage</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">NASA Moon Base Challenge, High School Division, 2026–27. Of the six topics, this team took the first: Power Generation and Storage. Move the pointer. The array turns toward the sun, and the habitat stores what it can.</p>
              <p className="mt-5">
                <a href="https://moonbasechallenge.org" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4" data-testid="link-official-moon-base">Moon Base Challenge site</a>
              </p>
            </div>
            <MoonPower />
          </div>
        </section>
        <section className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap">
            <h2 className="font-display max-w-2xl text-4xl font-medium tracking-[-.03em]">Six topics. We took power.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[hsl(var(--muted-foreground))]">Season in progress. The drawing is our model of the topic, built for this page.</p>
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic, index) => (
                <li key={topic.name} className="border-t border-[hsl(var(--foreground))] pt-4">
                  <p className="text-sm font-semibold text-[hsl(var(--primary))]">0{index + 1}{topic.ours ? ' · Our topic' : ''}</p>
                  <p className="font-display mt-2 text-2xl font-medium">{topic.name}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm font-semibold" data-testid="text-status-moon-base">Season in progress</p>
            <h2 className="font-display mt-16 text-3xl font-medium">Sponsors</h2>
            <div className="mt-6"><SponsorList /></div>
            <SponsorshipDocument />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
