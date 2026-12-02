import { ArcRocket } from '@/components/arc-rocket';
import { SponsorshipDocument } from '@/components/help-sponsor';
import { SiteFrame } from '@/components/site-frame';
import { placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

const facts = [
  ['Season', '2027'],
  ['Team', '5 students'],
  ['Place', placeLine],
  ['Lead', 'Hassan Zaanoun'],
];

export default function ArcPage() {
  useDocumentTitle('American Rocketry Challenge · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="pb-16 pt-28 sm:pb-24 sm:pt-36">
          <div className="section-wrap grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-[hsl(var(--primary))]">2027 · {placeLine}</p>
              <h1 className="font-display mt-3 text-5xl font-medium leading-[1.05] tracking-[-.03em] sm:text-6xl">American Rocketry Challenge</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Also called TARC. Five students from {placeLine}, led by Hassan Zaanoun. We participate. Move the pointer and the rocket pitches toward it.</p>
              <p className="mt-5">
                <a href="https://www.rocketrychallenge.org/" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4" data-testid="link-official-arc">American Rocketry Challenge site</a>
              </p>
            </div>
            <ArcRocket />
          </div>
        </section>
        <section className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap">
            <h2 className="font-display text-4xl font-medium tracking-[-.03em]">Five students from Monroe</h2>
            <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map(([label, value]) => (
                <div key={label} className="border-t border-[hsl(var(--foreground))] pt-4">
                  <dt className="text-sm font-semibold text-[hsl(var(--primary))]">{label}</dt>
                  <dd className="font-display mt-2 text-2xl font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm font-semibold" data-testid="text-status-arc">Season in progress</p>
            <SponsorshipDocument />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
