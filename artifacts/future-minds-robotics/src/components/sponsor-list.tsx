import { sponsors } from '@/data/sponsors';

function sponsorTestId(name: string) {
  return `link-sponsor-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

export function SponsorList() {
  return (
    <ul className="grid gap-4">
      {sponsors.map((sponsor) => {
        const dark = sponsor.surface === 'dark';
        return (
          <li key={sponsor.href}>
            <a
              href={sponsor.href}
              target="_blank"
              rel="noreferrer"
              data-testid={sponsorTestId(sponsor.name)}
              className={`flex items-center justify-between gap-6 rounded-lg px-6 py-8 sm:px-10 ${dark ? 'bg-[#141414]' : 'border border-[hsl(var(--border))] bg-[hsl(var(--card))]'}`}
            >
              <img src={sponsor.logoSrc} alt={sponsor.alt} width={347} height={53} className="h-12 w-auto max-w-[16rem] object-contain sm:h-16" />
              <span className={`shrink-0 text-sm font-semibold underline underline-offset-4 ${dark ? 'text-[hsl(var(--background))]' : ''}`}>Visit</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
