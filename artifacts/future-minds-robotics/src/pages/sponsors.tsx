import { SponsorList } from '@/components/sponsor-list';
import { SiteFrame } from '@/components/site-frame';
import { composeUrl, contactEmail, donateUrl, sponsorshipDocumentUrl } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function SponsorsPage() {
  useDocumentTitle('Sponsors · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="pb-16 pt-28 sm:pb-24 sm:pt-36">
          <div className="section-wrap grid items-start gap-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-[hsl(var(--primary))]">Sponsors</p>
              <h1 className="font-display mt-3 text-5xl font-medium leading-[1.05] tracking-[-.03em] sm:text-6xl">Why sponsor us</h1>
              <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">FutureMinds Robotics is a student-led workshop in Monroe Township, New Jersey. High school students mentor grades 4–8 in FIRST LEGO League and field teams for the NASA Moon Base Challenge and the American Rocketry Challenge. Participation for students in grades 6–12 is free or low-cost. A sponsor keeps the parts on the table.</p>
              <p className="mt-4 max-w-[40rem] leading-relaxed text-[hsl(var(--muted-foreground))]">Donations are made to The Hack Foundation, a 501(c)(3), for the benefit of FutureMinds Robotics.</p>
            </div>
            <aside className="border-t border-[hsl(var(--foreground))] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-sm font-semibold text-[hsl(var(--primary))]">Talk to the team</p>
              <p className="mt-3 leading-relaxed">For a parts gift, a donation, or a question about the workshop.</p>
              <a href={composeUrl('Sponsoring FutureMinds Robotics')} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-md bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))]">Contact us</a>
              <p className="mt-4 text-sm"><a className="underline underline-offset-4" href={donateUrl} target="_blank" rel="noreferrer">Donate through Hack Club Bank</a></p>
              <p className="mt-2 text-sm"><a className="underline underline-offset-4" href={sponsorshipDocumentUrl} target="_blank" rel="noreferrer" data-testid="link-sponsorship-document">Fiscal sponsorship document</a></p>
              <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">{contactEmail}</p>
            </aside>
          </div>
        </section>
        <section className="border-t border-[hsl(var(--border))] py-16 sm:py-24">
          <div className="section-wrap">
            <h2 className="font-display text-4xl font-medium tracking-[-.03em]">Current sponsors</h2>
            <p className="mt-3 max-w-xl text-[hsl(var(--muted-foreground))]">Bioenno Power backs the workshop. The mark links to them.</p>
            <div className="mt-8">
              <SponsorList />
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
