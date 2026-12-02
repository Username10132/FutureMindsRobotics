import { useEffect, useState } from 'react';
import { ArrowUpRight, Send, X } from 'lucide-react';
import { composeUrl, contactEmail } from '@/data/org';

export type ModalKind = 'volunteer' | 'contact';

export function ContactModal({ kind, onClose }: { kind: ModalKind; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);
  const title = kind === 'volunteer' ? 'Volunteer' : 'Email the team';
  const intro = 'For sponsors, parents, and competition organizers.';
  if (sent) {
    return (
      <div onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} className="fixed inset-0 z-50 flex items-center justify-center bg-[hsl(var(--foreground)/.7)] p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="noisy relative w-full max-w-lg overflow-hidden rounded-[2rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] p-8 shadow-[10px_10px_0_hsl(var(--foreground))] sm:p-12">
          <button type="button" onClick={onClose} className="absolute right-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5" aria-label="Close message" data-testid="button-close-success"><X size={17} /> Close</button>
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))]"><Send size={24} /></div>
          <h2 id="modal-title" className="font-display text-4xl font-bold tracking-[-.05em]">Check your email app.</h2>
          <p className="mt-4 text-lg leading-relaxed">It should be addressed to {contactEmail}. If it did not open, use that address.</p>
          <button type="button" onClick={onClose} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--foreground))] px-5 py-3 font-semibold text-[hsl(var(--card))] transition-transform hover:-translate-y-0.5" data-testid="button-done-contact">Back to website <ArrowUpRight size={17} /></button>
        </div>
      </div>
    );
  }
  return (
    <div onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[hsl(var(--foreground)/.7)] p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="noisy relative my-5 w-full max-w-xl overflow-hidden rounded-[2rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] p-6 shadow-[10px_10px_0_hsl(var(--foreground))] sm:p-10">
        <button type="button" onClick={onClose} className="absolute right-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5" aria-label="Close contact form" data-testid="button-close-contact"><X size={17} /> Close</button>
        <h2 id="modal-title" className="font-display mt-4 pr-16 text-4xl font-bold tracking-[-.05em]">{title}</h2>
        <p className="mt-3 max-w-md leading-relaxed text-[hsl(var(--muted-foreground))]">{intro}</p>
        <div className="mt-6 rounded-2xl border-2 border-[hsl(var(--border))] bg-[hsl(var(--muted)/.55)] p-4">
          <p className="font-mono-custom text-[10px] tracking-[.12em] text-[hsl(var(--primary))]">PUBLIC CONTACT</p>
          <p className="mt-2 text-sm">For sponsors, parents, and competition organizers.</p>
          <a href={composeUrl('FutureMinds Robotics')} target="_blank" rel="noreferrer" className="mt-2 inline-block font-semibold underline decoration-[hsl(var(--primary)/.45)] underline-offset-4 hover:text-[hsl(var(--primary))]" data-testid="text-contact-email">{contactEmail}</a>
        </div>
        <form onSubmit={(event) => {
          event.preventDefault();
          const subject = kind === 'volunteer' ? 'Volunteering with FutureMinds Robotics' : 'FutureMinds Robotics';
          const body = `${name}\n${email}\n\n${message}`;
          window.open(composeUrl(subject, body), '_blank', 'noopener,noreferrer');
          setSent(true);
        }} className="mt-8 space-y-4">
          <label className="block text-sm font-semibold">Your name<input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 block w-full rounded-xl border-2 border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 outline-none transition-colors focus:border-[hsl(var(--primary))]" placeholder="What should we call you?" data-testid="input-contact-name" /></label>
          <label className="block text-sm font-semibold">Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 block w-full rounded-xl border-2 border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 outline-none transition-colors focus:border-[hsl(var(--primary))]" placeholder="you@example.com" data-testid="input-contact-email" /></label>
          <label className="block text-sm font-semibold">A few words<textarea required value={message} onChange={(event) => setMessage(event.target.value)} className="mt-2 block min-h-28 w-full resize-y rounded-xl border-2 border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 outline-none transition-colors focus:border-[hsl(var(--primary))]" placeholder={kind === 'volunteer' ? 'I’d love to help by...' : 'I’m curious about...'} data-testid="input-contact-message" /></label>
          <button type="submit" className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-5 py-3.5 font-semibold text-[hsl(var(--primary-foreground))] shadow-[4px_4px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-0.5" data-testid="button-submit-contact">Send the note <Send size={17} className="transition-transform group-hover:translate-x-1" /></button>
          <button type="button" onClick={onClose} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[hsl(var(--foreground))] px-5 py-3 font-semibold transition-colors hover:bg-[hsl(var(--muted))]" data-testid="button-back-to-website">Back to website <ArrowUpRight size={17} /></button>
        </form>
      </div>
    </div>
  );
}
