import { Link } from 'wouter';
import { SiteFrame } from '@/components/site-frame';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function NotFound() {
  useDocumentTitle('Page not found · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="noisy bg-[hsl(var(--secondary))] pb-24 pt-36">
          <div className="section-wrap">
            <h1 className="font-display text-5xl font-bold tracking-[-.06em] sm:text-7xl">That page isn’t here.</h1>
            <Link href="/" className="mt-8 inline-flex rounded-full bg-[hsl(var(--foreground))] px-5 py-3 font-semibold text-[hsl(var(--card))]" data-testid="link-not-found-home">Back home</Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
