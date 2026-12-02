import buildPhoto from '@assets/IMG_3548_1788480031837.jpeg';
import { PhotoSlot } from '@/components/photo-slot';
import { SiteShell } from '@/components/site-shell';
import type { TeamPageData } from '@/data/teams';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function TeamPage({ team }: { team: TeamPageData }) {
  useDocumentTitle(`${team.title} · FutureMinds Robotics`);
  return (
    <SiteShell>
      <article className="section-wrap py-10 md:py-14">
        <p className="text-sm font-semibold text-[hsl(var(--primary))]">{team.season}</p>
        <h1 className="font-display mt-2 max-w-3xl text-balance text-4xl leading-tight sm:text-5xl">{team.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{team.overview}</p>
        {team.externalHref && team.externalLabel && (
          <p className="mt-4 text-sm">
            We participate in this contest.{' '}
            <a href={team.externalHref} target="_blank" rel="noreferrer" className="letter-link font-semibold underline" data-testid={`link-official-${team.testId}`}>
              {team.externalLabel}
            </a>
          </p>
        )}

        <div className="mt-8 max-w-xl">
          {team.photoSlot ? <PhotoSlot label={team.photoSlot} /> : (
            <figure>
              <img src={buildPhoto} alt="LEGO robot from the team's build photos" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">Build photo from our files.</figcaption>
            </figure>
          )}
        </div>

        <div className="mt-10 grid gap-8 border-t border-[hsl(var(--foreground))] pt-6 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide">Goal</h2>
            <p className="mt-2 text-lg leading-relaxed">{team.goal}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide">Status</h2>
            <p className="mt-2 text-lg leading-relaxed" data-testid={`text-status-${team.testId}`}>{team.status}</p>
          </div>
        </div>

        {team.facts && team.facts.length > 0 && (
          <dl className="mt-8 grid gap-4 border-t border-[hsl(var(--border))] pt-6 sm:grid-cols-2">
            {team.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-[hsl(var(--muted-foreground))]">{fact.label}</dt>
                <dd className="mt-1 text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {team.awards && team.awards.length > 0 && (
          <div className="mt-8 max-w-2xl border-t border-[hsl(var(--border))] pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide">Awards already listed for earlier seasons</h2>
            <ul className="mt-3 space-y-1">
              {team.awards.map((award) => (
                <li key={award.year}>{award.year}: {award.name}</li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </SiteShell>
  );
}
