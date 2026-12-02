import { Link } from 'wouter';
import logoImage from '@assets/future-minds-robotics-logo-clean.png';
import { SiteFrame } from '@/components/site-frame';
import { adultOfficers, fiscalSponsorshipUrl, hcbOrgUrl, legalStatus, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';
import hassanPhoto from '/profile.jpg';

export default function AboutPage() {
  useDocumentTitle('About · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="pb-16 pt-28 sm:pt-36">
          <div className="section-wrap grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold text-[hsl(var(--primary))]">{placeLine}</p>
              <h1 className="font-display mt-3 max-w-[14ch] text-5xl font-medium leading-[1.05] tracking-[-.03em] sm:text-6xl">Student-led. Adult-backed.</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">FutureMinds Robotics is a student-led youth STEM nonprofit based in {placeLine}, serving middle and high school students from the community.</p>
            </div>
            <img src={logoImage} alt="FutureMinds Robotics logo" className="h-36 w-36 object-contain" />
          </div>
        </section>
        <section className="border-t border-[hsl(var(--border))] py-16">
          <div className="section-wrap grid gap-12 lg:grid-cols-2">
            <article>
              <h2 className="font-display text-3xl font-medium">Legal status</h2>
              <p className="mt-4 text-lg leading-relaxed" data-testid="text-legal-status">{legalStatus}</p>
              <p className="mt-4 text-sm">
                <a className="font-semibold underline underline-offset-4" href={fiscalSponsorshipUrl}>Hack Club fiscal sponsorship</a>
                <span className="px-2 text-[hsl(var(--muted-foreground))]">/</span>
                <a className="font-semibold underline underline-offset-4" href={hcbOrgUrl}>Hack Club Bank page</a>
              </p>
            </article>
            <article>
              <img src={hassanPhoto} alt="Hassan Zaanoun" className="h-28 w-28 rounded-lg object-cover" />
              <h2 className="font-display mt-4 text-3xl font-medium">Hassan Zaanoun</h2>
              <p className="mt-2 leading-relaxed text-[hsl(var(--muted-foreground))]">Student Founder and Captain. Monroe Township High School. Co-founder: Rayan Singer.</p>
            </article>
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl font-medium">Adult officers</h2>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2" data-testid="text-adult-officer">
                {adultOfficers.map((officer) => (
                  <li key={officer.name} className="border-t border-[hsl(var(--foreground))] pt-4">
                    <p className="font-display text-3xl font-medium">{officer.name}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Open to students in grades 6–12. Participation is free or low-cost. <Link href="/" className="font-semibold text-[hsl(var(--foreground))] underline underline-offset-4">Back home</Link></p>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
