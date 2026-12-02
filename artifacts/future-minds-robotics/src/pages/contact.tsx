import { SiteFrame } from '@/components/site-frame';
import { composeUrl, contactEmail, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function ContactPage() {
  useDocumentTitle('Contact · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="noisy bg-[hsl(var(--secondary))] pb-20 pt-32 sm:pt-40">
          <div className="section-wrap max-w-3xl">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">FOR SPONSORS, PARENTS, AND COMPETITION ORGANIZERS</p>
            <h1 className="font-display mt-4 text-5xl font-bold tracking-[-.06em] sm:text-7xl">Contact</h1>
            <p className="mt-6 text-lg">{placeLine}</p>
            <a href={composeUrl('FutureMinds Robotics')} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-[hsl(var(--foreground))] px-5 py-3 font-semibold text-[hsl(var(--card))] shadow-[4px_4px_0_hsl(var(--primary))]" data-testid="text-contact-email">{contactEmail}</a>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
