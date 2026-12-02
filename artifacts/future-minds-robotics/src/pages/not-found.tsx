import { Link } from 'wouter';
import { SiteShell } from '@/components/site-shell';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function NotFound() {
  useDocumentTitle('Page not found · FutureMinds Robotics');
  return (
    <SiteShell>
      <section className="section-wrap py-16">
        <h1 className="font-display text-5xl">That page isn’t here.</h1>
        <p className="mt-4 max-w-xl text-lg">Try the program links or the about page.</p>
        <Link href="/" className="letter-link mt-6 inline-block font-semibold underline" data-testid="link-not-found-home">Back to the home page</Link>
      </section>
    </SiteShell>
  );
}
