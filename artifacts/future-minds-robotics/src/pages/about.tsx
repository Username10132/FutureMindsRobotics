import hassanPhoto from '/profile.jpg';
import { PhotoSlot } from '@/components/photo-slot';
import { SiteShell } from '@/components/site-shell';
import { adultOfficers, fiscalSponsorshipUrl, hcbOrgUrl, legalStatus, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function AboutPage() {
  useDocumentTitle('About · FutureMinds Robotics');
  return (
    <SiteShell>
      <article className="section-wrap grid items-start gap-10 py-10 md:grid-cols-[1fr_16rem] md:py-14">
        <div className="max-w-2xl">
          <h1 className="font-display text-5xl">About</h1>

          <section className="mt-8 border-t border-[hsl(var(--foreground))] pt-6" aria-labelledby="who-title">
            <h2 id="who-title" className="font-display text-3xl">Who we are</h2>
            <p className="mt-3 text-lg leading-relaxed">
              FutureMinds Robotics is a student-led youth STEM nonprofit based in {placeLine}, serving middle and high school students from the community.
            </p>
          </section>

          <section className="mt-8 border-t border-[hsl(var(--border))] pt-6" aria-labelledby="legal-title">
            <h2 id="legal-title" className="font-display text-3xl">Legal status</h2>
            <p className="mt-3 leading-relaxed" data-testid="text-legal-status">{legalStatus}</p>
            <p className="mt-3 text-sm leading-relaxed">
              <a href={fiscalSponsorshipUrl} target="_blank" rel="noreferrer" className="letter-link underline">Hack Club fiscal sponsorship</a>
              {' · '}
              <a href={hcbOrgUrl} target="_blank" rel="noreferrer" className="letter-link underline">FutureMinds Robotics on Hack Club Bank</a>
            </p>
          </section>

          <section className="mt-8 border-t border-[hsl(var(--border))] pt-6" aria-labelledby="leadership-title">
            <h2 id="leadership-title" className="font-display text-3xl">Leadership</h2>
            <div className="mt-4 flex gap-4">
              <img src={hassanPhoto} alt="Hassan Zaanoun" className="h-28 w-24 object-cover" />
              <div>
                <p className="font-semibold">Student Founder &amp; Captain: Hassan Zaanoun</p>
                <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">Student at Monroe Township High School.</p>
                <p className="mt-3 text-sm">Co-founder: Rayan Singer</p>
              </div>
            </div>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide">Adult officers</h3>
            <ul className="mt-3 space-y-3" data-testid="text-adult-officer">
              {adultOfficers.map((officer) => (
                <li key={officer.name}>
                  <p className="font-semibold">{officer.name}</p>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">{officer.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-[hsl(var(--border))] pt-6" aria-labelledby="community-title">
            <h2 id="community-title" className="font-display text-3xl">Community</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Open to students in grades 6–12. Participation is free or low-cost, funded by sponsors and donations.
            </p>
          </section>
        </div>
        <PhotoSlot label="a group photo of FutureMinds students" />
      </article>
    </SiteShell>
  );
}
