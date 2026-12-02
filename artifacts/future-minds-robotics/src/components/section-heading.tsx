import { type ReactNode, useEffect, useRef } from 'react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible');
        observer.unobserve(element);
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function SectionHeading({ eyebrow, title, body, light = false }: { eyebrow: string; title: ReactNode; body?: string; light?: boolean }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${light ? 'text-[hsl(var(--card))]' : ''}`}>
      <p className={`eyebrow mb-5 ${light ? 'text-[hsl(var(--secondary))]' : 'text-[hsl(var(--primary))]'}`}>{eyebrow}</p>
      <h2 className="font-display max-w-3xl text-balance text-4xl font-bold leading-[.98] tracking-[-.05em] sm:text-6xl">{title}</h2>
      {body && <p className={`mt-6 max-w-xl text-lg leading-relaxed ${light ? 'text-[hsl(var(--card)/.7)]' : 'text-[hsl(var(--muted-foreground))]'}`}>{body}</p>}
    </div>
  );
}
