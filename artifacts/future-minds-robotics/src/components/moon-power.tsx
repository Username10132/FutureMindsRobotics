import { useEffect, useRef, useState } from 'react';

type PowerView = {
  sunX: number;
  sunY: number;
  generation: number;
  storage: number;
  tracking: boolean;
};

const horizon = 0.64;

function generationFor(sunY: number) {
  const above = Math.max(0, (horizon - sunY) / horizon);
  return Math.min(1, above * 1.2);
}

export function MoonPower() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef({ x: 0.74, y: 0.24 });
  const storageRef = useRef(0.62);
  const trackingRef = useRef(true);
  const [view, setView] = useState<PowerView>({ sunX: 0.74, sunY: 0.24, generation: 0.75, storage: 0.62, tracking: true });

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!trackingRef.current) {
        const sweep = now / 4200;
        sunRef.current = {
          x: 0.5 + Math.sin(sweep) * 0.4,
          y: 0.46 - Math.cos(sweep) * 0.3,
        };
      }
      const generation = generationFor(sunRef.current.y);
      storageRef.current = Math.min(1, Math.max(0, storageRef.current + (generation - 0.34) * dt * 0.42));
      setView({
        sunX: sunRef.current.x,
        sunY: sunRef.current.y,
        generation,
        storage: storageRef.current,
        tracking: trackingRef.current,
      });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  const moveSun = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    sunRef.current = {
      x: Math.min(0.94, Math.max(0.06, (clientX - rect.left) / rect.width)),
      y: Math.min(0.9, Math.max(0.08, (clientY - rect.top) / rect.height)),
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const generation = generationFor(sunRef.current.y);
      storageRef.current = Math.min(1, Math.max(0.15, generation));
      setView({ sunX: sunRef.current.x, sunY: sunRef.current.y, generation, storage: storageRef.current, tracking: trackingRef.current });
    }
  };

  const toggle = () => {
    trackingRef.current = !trackingRef.current;
    setView((current) => ({ ...current, tracking: trackingRef.current }));
  };

  const day = view.generation > 0.08;
  const rawTilt = Math.atan2(view.sunX - 0.62, 0.34 - view.sunY) * (180 / Math.PI) - 90;
  const panelAngle = Math.max(-26, Math.min(26, rawTilt));
  const cells = 8;
  const lit = Math.round(view.storage * cells);
  const status = view.tracking ? 'Tracking' : 'Paused';
  const sunX = 80 + view.sunX * 480;
  const sunY = 36 + Math.min(view.sunY, 0.42) * 150;

  return (
    <div
      ref={stageRef}
      onPointerMove={(event) => { if (trackingRef.current) moveSun(event.clientX, event.clientY); }}
      className="relative w-full cursor-crosshair overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
      data-testid="moon-power-stage"
      role="group"
      aria-label="Interactive model. Move the pointer to move the sun. The solar array tracks it and the base stores power for lunar night."
    >
      <svg viewBox="0 0 640 220" className="block h-auto w-full" aria-hidden="true">
        <rect width="640" height="168" fill="#17241e" />
        <g fill="#f7f4ee" opacity="0.75">
          <circle cx="48" cy="32" r="1.2" /><circle cx="140" cy="58" r="1" /><circle cx="230" cy="24" r="1.3" />
          <circle cx="340" cy="70" r="1" /><circle cx="500" cy="36" r="1.2" /><circle cx="590" cy="64" r="1" />
        </g>
        <g transform={`translate(${Math.min(Math.max(sunX, 36), 600)} ${Math.min(Math.max(sunY, 28), 90)})`} opacity={day ? 1 : 0.4}>
          <circle r="14" fill="none" stroke="#f7f4ee" strokeWidth="1.25" />
          <circle r="3" fill="#f7f4ee" />
        </g>
        <rect y="168" width="640" height="52" fill="#f7f4ee" />
        <line x1="0" y1="214" x2="640" y2="214" stroke="#1a1814" strokeWidth="1" />
        <g transform="translate(48 136)">
          <rect width="168" height="78" fill="#f7f4ee" stroke="#1a1814" strokeWidth="1.5" />
          <rect x="16" y="14" width="44" height="24" fill="none" stroke="#1a1814" strokeWidth="1.25" />
          <rect x="108" y="14" width="44" height="24" fill={view.storage > 0.4 ? '#1c4a38' : 'none'} stroke="#1a1814" strokeWidth="1.25" />
          <line x1="168" y1="58" x2="292" y2="58" stroke="#1c4a38" strokeWidth="1.5" />
        </g>
        <g transform={`translate(352 96) rotate(${panelAngle} 88 36)`}>
          <rect width="176" height="72" fill="#f7f4ee" stroke="#1a1814" strokeWidth="1.5" />
          {Array.from({ length: 8 }, (_, index) => {
            const col = index % 4;
            const row = Math.floor(index / 4);
            return <rect key={index} x={8 + col * 42} y={10 + row * 28} width="32" height="18" fill={day ? '#1c4a38' : 'none'} opacity={day ? 0.25 + view.generation * 0.75 : 1} stroke="#1c4a38" strokeWidth="1" />;
          })}
        </g>
      </svg>
      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-xs font-semibold">
        <div>
          <p>Generation {Math.round(view.generation * 100)}%</p>
          <div className="mt-1 h-2 w-20 overflow-hidden rounded-full bg-[hsl(var(--foreground)/.15)] sm:w-28"><span className="block h-full bg-[hsl(var(--primary))]" style={{ width: `${view.generation * 100}%` }} /></div>
        </div>
        <div className="text-right">
          <p>Storage {Math.round(view.storage * 100)}%</p>
          <div className="mt-1 flex justify-end gap-1">
            {Array.from({ length: cells }, (_, index) => <span key={index} className="h-3 w-2 rounded-[2px]" style={{ background: index < lit ? '#1c4a38' : 'rgba(17,24,39,.25)' }} />)}
          </div>
        </div>
        <button type="button" onClick={toggle} aria-pressed={view.tracking} className="inline-flex items-center gap-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-1.5" data-testid="button-moon-power">
          <span className={`inline-block h-2 w-2 rounded-full ${view.tracking ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--muted-foreground))]'}`} />
          {status}
        </button>
      </div>
    </div>
  );
}
