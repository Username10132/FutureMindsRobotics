import { Link } from 'wouter';
import { SiteFrame } from '@/components/site-frame';
import { adultOfficers, fiscalSponsorshipUrl, hcbOrgUrl, legalStatus, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';
import hassanPhoto from '/profile.jpg';
import somayahPhoto from '@/assets/somayah.png';

export default function AboutPage() {
  useDocumentTitle('About · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="noisy bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pt-40">
          <div className="section-wrap">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">{placeLine.toUpperCase()}</p>
            <h1 className="font-display mt-4 max-w-3xl text-5xl font-bold tracking-[-.06em] sm:text-7xl">Student-led. Adult-backed.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">FutureMinds Robotics is a student-led youth STEM nonprofit based in {placeLine}, serving middle and high school students from the community.</p>
          </div>
        </section>
        <section className="paper-grid py-16">
          <div className="section-wrap grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
            <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))]">
              <p className="eyebrow text-[hsl(var(--primary))]">Legal status</p>
              <p className="mt-4 text-lg leading-relaxed" data-testid="text-legal-status">{legalStatus}</p>
              <p className="mt-4 text-sm">
                <a className="font-semibold underline" href={fiscalSponsorshipUrl}>Hack Club fiscal sponsorship</a>
                {' · '}
                <a className="font-semibold underline" href={hcbOrgUrl}>Hack Club Bank page</a>
              </p>
            </article>
            <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--primary))] p-7 text-[hsl(var(--primary-foreground))] shadow-[6px_6px_0_hsl(var(--foreground))]">
              <img src={hassanPhoto} alt="Hassan Zaanoun" className="h-24 w-24 rounded-2xl border-2 border-[hsl(var(--foreground))] object-cover" />
              <p className="mt-6 font-display text-3xl font-bold tracking-[-.04em]">Hassan Zaanoun</p>
              <p className="mt-2 text-sm opacity-80">Student Founder and Captain. Monroe Township High School. Co-founder: Rayan Singer.</p>
            </article>
            <h2 className="font-display text-4xl font-bold tracking-[-.05em] lg:col-span-2">Adult officers</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2" data-testid="text-adult-officer">
              {adultOfficers.map((officer) => (
                <li key={officer.name} className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] p-6 shadow-[6px_6px_0_hsl(var(--foreground))]">
                  {officer.name === 'Somayah E.' ? <img src={somayahPhoto} alt="Somayah E." width={682} height={632} className="mb-4 h-32 w-auto object-contain" /> : null}
                  <p className="font-display text-3xl font-bold">{officer.name}</p>
                  {officer.name === 'Somayah E.' ? (
                    <a href="https://www.linkedin.com/in/somayah-elsamra-mpa-9877201b7/" target="_blank" rel="noreferrer" className="mt-4 inline-block font-semibold underline decoration-[hsl(var(--foreground))] underline-offset-4" data-testid="link-somayah-linkedin">LinkedIn</a>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="text-sm lg:col-span-2">Open to students in grades 6–12. Participation is free or low-cost. <Link href="/" className="font-semibold underline">Back home</Link></p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
