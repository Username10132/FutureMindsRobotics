import { sponsorshipDocumentUrl } from '@/data/org';

export function SponsorshipDocument() {
  return (
    <p className="mt-10 text-base leading-relaxed">
      <a
        href={sponsorshipDocumentUrl}
        target="_blank"
        rel="noreferrer"
        className="font-semibold underline decoration-[hsl(var(--foreground))] underline-offset-4"
        data-testid="link-sponsorship-document"
      >
        official sponsorship document
      </a>
    </p>
  );
}
