import { sponsors } from '@/data/sponsors';

function sponsorTestId(name: string) {
  return `link-sponsor-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

export function SponsorList() {
  return (
    <ul className="flex flex-wrap gap-6">
      {sponsors.map((sponsor) => {
        const dark = sponsor.surface === 'dark';
        return (
          <li key={sponsor.href}>
            <a
              href={sponsor.href}
              target="_blank"
              rel="noreferrer"
              data-testid={sponsorTestId(sponsor.name)}
              className={`flex w-full max-w-sm flex-col items-start gap-3 border px-5 py-4 sm:w-80 ${dark ? 'border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))]' : 'border-[hsl(var(--border))] bg-[hsl(var(--card))]'}`}
            >
              <img src={sponsor.logoSrc} alt={sponsor.alt} className="h-12 w-auto max-w-full object-contain object-left" />
              <span className={`text-sm ${dark ? 'text-[hsl(var(--card)/.8)]' : 'text-[hsl(var(--muted-foreground))]'}`}>{sponsor.name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
