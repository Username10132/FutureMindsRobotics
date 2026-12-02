import { ArcRocket } from '@/components/arc-rocket';
import { SiteFrame } from '@/components/site-frame';
import { approvingAdult, placeLine, teamAdult } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function ArcPage() {
  useDocumentTitle('American Rocketry Challenge · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="noisy relative overflow-hidden bg-[hsl(var(--secondary))] pb-20 pt-32 sm:pt-40">
          <div className="section-wrap grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="font-mono-custom text-[10px] tracking-[.14em]">2027 · {placeLine.toUpperCase()}</p>
              <h1 className="font-display mt-4 text-balance text-5xl font-bold leading-[.9] tracking-[-.06em] sm:text-7xl">Five students. One rocket. Point it.</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">We participate in the American Rocketry Challenge, also called TARC, for the 2027 season. The team is five students from {placeLine}, led by Hassan Zaanoun. {teamAdult.name} comes with the team. {approvingAdult.name} is the parent who approves.</p>
              <p className="mt-4 text-sm">
                We participate in this contest.{' '}
                <a href="https://www.rocketrychallenge.org/" target="_blank" rel="noreferrer" className="font-semibold underline decoration-[hsl(var(--foreground))] underline-offset-4" data-testid="link-official-arc">American Rocketry Challenge site</a>
              </p>
            </div>
            <ArcRocket />
          </div>
        </section>
        <section className="paper-grid py-20 sm:py-28">
          <div className="section-wrap">
            <p className="eyebrow mb-5 text-[hsl(var(--primary))]">Same colors. Different machine.</p>
            <h2 className="font-display max-w-3xl text-4xl font-bold tracking-[-.05em] sm:text-6xl">The rocket chases your cursor the way the LEGO bot does.</h2>
            <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ['Season', '2027'],
                ['Team', '5 students'],
                ['Place', placeLine],
                ['Lead', 'Hassan Zaanoun'],
                ['Comes with the team', teamAdult.name],
                ['Parent approval', approvingAdult.name],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[1.4rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-5 shadow-[5px_5px_0_hsl(var(--foreground))]">
                  <dt className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--primary))]">{label}</dt>
                  <dd className="mt-4 font-display text-2xl font-bold tracking-[-.04em]">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 font-mono-custom text-[10px] tracking-[.14em]" data-testid="text-status-arc">SEASON IN PROGRESS</p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
