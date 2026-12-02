import { Link } from 'wouter';
import { SiteFrame } from '@/components/site-frame';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function NotFound() {
  useDocumentTitle('Page not found · FutureMinds Robotics');
  return (
    <SiteFrame>
      <main>
        <section className="pb-24 pt-36">
          <div className="section-wrap">
            <h1 className="font-display text-5xl font-medium tracking-[-.03em]">That page isn’t here.</h1>
            <Link href="/" className="mt-8 inline-flex rounded-md bg-[hsl(var(--primary))] px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))]" data-testid="link-not-found-home">Back home</Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
