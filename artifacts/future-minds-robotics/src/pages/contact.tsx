import { SiteFrame } from '@/components/site-frame';
import { composeUrl, contactEmail, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function ContactPage() {
  useDocumentTitle('Contact · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="pb-20 pt-28 sm:pt-36">
          <div className="section-wrap">
            <p className="text-sm font-semibold text-[hsl(var(--primary))]">For sponsors, parents, and competition organizers</p>
            <h1 className="font-display mt-3 text-5xl font-medium tracking-[-.03em] sm:text-6xl">Contact</h1>
            <p className="mt-5 text-lg text-[hsl(var(--muted-foreground))]">{placeLine}</p>
            <a href={composeUrl('FutureMinds Robotics')} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-md bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))]" data-testid="text-contact-email">{contactEmail}</a>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
