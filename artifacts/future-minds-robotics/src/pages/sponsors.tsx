import { SiteShell } from '@/components/site-shell';
import { SponsorList } from '@/components/sponsor-list';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function SponsorsPage() {
  useDocumentTitle('Sponsors · FutureMinds Robotics');
  return (
    <SiteShell>
      <article className="section-wrap py-10 md:py-14">
        <h1 className="font-display text-5xl">Sponsors</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">Organizations that support FutureMinds Robotics. Each logo links to that sponsor’s site.</p>
        <div className="mt-8">
          <SponsorList />
        </div>
      </article>
    </SiteShell>
  );
}
