import { SponsorList } from '@/components/sponsor-list';
import { SiteFrame } from '@/components/site-frame';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function SponsorsPage() {
  useDocumentTitle('Sponsors · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="noisy bg-[hsl(var(--secondary))] pb-16 pt-32 sm:pt-40">
          <div className="section-wrap">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">THE WALL</p>
            <h1 className="font-display mt-4 text-5xl font-bold tracking-[-.06em] sm:text-7xl">Sponsors</h1>
            <p className="mt-5 max-w-xl text-lg">Bioenno Power is the first name up. The logo goes to their site. Another sponsor is another line in the list.</p>
          </div>
        </section>
        <section className="paper-grid py-16">
          <div className="section-wrap">
            <SponsorList />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
