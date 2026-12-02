import { Link } from 'wouter';
import buildPhoto from '@assets/IMG_3548_1788480031837.jpeg';
import { PhotoSlot } from '@/components/photo-slot';
import { SiteShell } from '@/components/site-shell';
import { SponsorList } from '@/components/sponsor-list';
import { adultOfficers, contactEmail, heroFiscalLine, mission } from '@/data/org';
import { sponsorsPath, teams } from '@/data/teams';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function Home() {
  useDocumentTitle('FutureMinds Robotics');
  const [lego, ...rest] = teams;
  const paired = rest.slice(0, 2);
  const rows = rest.slice(2);

  return (
    <SiteShell>
      <section className="section-wrap grid items-end gap-8 py-10 md:grid-cols-[1.15fr_.85fr] md:py-14" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title" className="font-display text-balance text-5xl leading-[1.05] sm:text-6xl">FutureMinds Robotics</h1>
          <p className="mt-4 max-w-xl text-xl leading-snug">{mission}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[hsl(var(--foreground)/.8)]" data-testid="text-fiscal-hero">{heroFiscalLine}</p>
          <p className="mt-2 text-sm">Email: <a className="letter-link underline" href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
          <p className="mt-1 text-sm" data-testid="text-home-adult-officer">
            Adult officers: {adultOfficers.map((officer) => officer.name).join(' and ')}.
          </p>
        </div>
        <figure>
          <img src={buildPhoto} alt="A LEGO robot from the team's build photos, sitting on carpet" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">LEGO robot from a build photo in our files.</figcaption>
        </figure>
      </section>

      <section id="programs" className="border-t border-[hsl(var(--border))] py-10 md:py-14" aria-labelledby="programs-title">
        <div className="section-wrap">
          <h2 id="programs-title" className="font-display text-4xl">Our programs</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">We enter more than one competition. The rocket team is one of them, not the whole organization.</p>

          {lego && (
            <article className="mt-8 grid gap-6 border-t border-[hsl(var(--foreground))] pt-6 md:grid-cols-[.8fr_1.2fr]">
              <img src={buildPhoto} alt="LEGO robot photographed on the floor" className="aspect-[4/3] w-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-[hsl(var(--primary))]">{lego.season}</p>
                <h3 className="font-display mt-1 text-3xl">{lego.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed">{lego.summary}</p>
                <Link href={lego.href} className="letter-link mt-4 inline-block font-semibold underline" data-testid={`link-home-${lego.testId}`}>Team page</Link>
              </div>
            </article>
          )}

          <div className="mt-2 grid gap-x-10 md:grid-cols-2">
            {paired.map((team) => (
              <article key={team.href} className="border-t border-[hsl(var(--border))] py-6">
                <p className="text-sm font-semibold text-[hsl(var(--primary))]">{team.season}</p>
                <h3 className="font-display mt-1 text-2xl">{team.title}</h3>
                <p className="mt-2 leading-relaxed">{team.summary}</p>
                <Link href={team.href} className="letter-link mt-3 inline-block font-semibold underline" data-testid={`link-home-${team.testId}`}>Team page</Link>
              </article>
            ))}
          </div>

          <div className="border-t border-[hsl(var(--border))]">
            {rows.map((team) => (
              <article key={team.href} className="grid gap-3 border-b border-[hsl(var(--border))] py-5 md:grid-cols-[11rem_1fr_auto] md:items-baseline">
                <p className="text-sm font-semibold text-[hsl(var(--primary))]">{team.season}</p>
                <div>
                  <h3 className="font-display text-2xl">{team.title}</h3>
                  <p className="mt-1 leading-relaxed">{team.summary}</p>
                </div>
                <Link href={team.href} className="letter-link font-semibold underline" data-testid={`link-home-${team.testId}`}>Team page</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap pb-4" aria-label="Team photo">
        <PhotoSlot label="the team at a meeting, a competition, or a build day" />
      </section>

      <section id="sponsors" className="section-wrap py-12" aria-labelledby="sponsors-title">
        <h2 id="sponsors-title" className="font-display text-3xl">Sponsors</h2>
        <p className="mt-2 max-w-xl">Bioenno Power is the first sponsor listed. The logo goes to their site.</p>
        <div className="mt-6">
          <SponsorList />
        </div>
        <Link href={sponsorsPath} className="letter-link mt-4 inline-block font-semibold underline" data-testid="link-home-sponsors">Sponsors page</Link>
      </section>
    </SiteShell>
  );
}
