import { SiteShell } from '@/components/site-shell';
import { contactEmail, placeLine } from '@/data/org';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function ContactPage() {
  useDocumentTitle('Contact · FutureMinds Robotics');
  return (
    <SiteShell>
      <article className="section-wrap max-w-2xl py-10 md:py-14">
        <h1 className="font-display text-5xl">Contact</h1>
        <p className="mt-4 text-lg">For sponsors, parents, and competition organizers.</p>
        <p className="mt-6 text-lg">
          Email: <a className="letter-link font-semibold underline" href={`mailto:${contactEmail}`} data-testid="text-contact-email">{contactEmail}</a>
        </p>
        <p className="mt-2 text-[hsl(var(--muted-foreground))]">{placeLine}</p>
      </article>
    </SiteShell>
  );
}
