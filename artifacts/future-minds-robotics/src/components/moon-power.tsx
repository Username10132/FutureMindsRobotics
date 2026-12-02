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
  const status = view.tracking ? 'ARRAY ON' : 'ARRAY OFF';
  const sunX = 80 + view.sunX * 480;
  const sunY = 36 + Math.min(view.sunY, 0.42) * 150;

  return (
    <div
      ref={stageRef}
      onPointerMove={(event) => { if (trackingRef.current) moveSun(event.clientX, event.clientY); }}
      className="relative aspect-[5/4] w-full cursor-crosshair overflow-hidden rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] shadow-[8px_8px_0_hsl(var(--foreground))]"
      data-testid="moon-power-stage"
      role="img"
      aria-label="Interactive model. Move the pointer to move the sun. The solar array tracks it and the base stores power for lunar night."
    >
      <svg viewBox="0 0 640 480" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="18" y="18" width="604" height="150" rx="18" fill="#111827" />
        <g transform={`translate(${sunX} ${sunY})`} opacity={day ? 1 : 0.45}>
          <circle r="34" fill="#f3c323" />
          <circle r="34" fill="none" stroke="#111827" strokeWidth="6" />
          <circle r="10" fill="#f8f4e8" stroke="#111827" strokeWidth="4" />
        </g>
        <rect x="36" y="292" width="568" height="150" rx="8" fill="#111827" />
        {Array.from({ length: 14 }, (_, index) => <circle key={index} cx={58 + (index % 7) * 78} cy={index < 7 ? 330 : 400} r="11" fill="#13b8ca" stroke="#f8f4e8" strokeWidth="3" />)}
        <g transform="translate(70 250)">
          <rect x="6" y="8" width="150" height="92" rx="10" fill="#111827" />
          <rect width="150" height="92" rx="12" fill="#f8f4e8" stroke="#111827" strokeWidth="6" />
          <rect y="28" width="150" height="16" fill="#d70b87" />
          <rect x="16" y="14" width="28" height="22" rx="4" fill={view.storage > 0.2 ? '#f3c323' : '#111827'} stroke="#111827" strokeWidth="4" />
          <rect x="104" y="14" width="28" height="22" rx="4" fill={view.storage > 0.55 ? '#f3c323' : '#111827'} stroke="#111827" strokeWidth="4" />
          <rect x="58" y="52" width="34" height="40" rx="4" fill="#13b8ca" stroke="#111827" strokeWidth="5" />
          <circle cx="22" cy="10" r="6" fill="#d70b87" stroke="#111827" strokeWidth="3" />
          <circle cx="128" cy="10" r="6" fill="#13b8ca" stroke="#111827" strokeWidth="3" />
        </g>
        <g transform={`translate(390 268) rotate(${panelAngle} 70 28)`}>
          <rect x="4" y="6" width="148" height="64" rx="8" fill="#111827" />
          <rect width="148" height="64" rx="10" fill="#13b8ca" stroke="#111827" strokeWidth="6" />
          {Array.from({ length: 6 }, (_, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            return <rect key={index} x={12 + col * 44} y={10 + row * 24} width="34" height="16" rx="3" fill="#111827" opacity={day ? 0.35 + view.generation * 0.5 : 0.25} />;
          })}
          <circle cx="12" cy="8" r="5" fill="#f3c323" stroke="#111827" strokeWidth="3" />
          <circle cx="136" cy="8" r="5" fill="#f3c323" stroke="#111827" strokeWidth="3" />
        </g>
        <rect x="250" y="318" width="150" height="18" rx="4" fill="#f8f4e8" stroke="#111827" strokeWidth="4" />
        <rect x="250" y="318" width={18 + view.storage * 132} height="18" rx="4" fill="#f3c323" />
      </svg>
      <button type="button" onClick={toggle} aria-pressed={view.tracking} className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 font-mono-custom text-[10px] shadow-[3px_3px_0_hsl(var(--foreground))]" data-testid="button-moon-power">
        <span className={`inline-block h-2 w-2 rounded-full ${view.tracking ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--accent))]'}`} />
        {status}
      </button>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 font-mono-custom text-[10px] tracking-[.08em]">
        <div>
          <p>GENERATION {Math.round(view.generation * 100)}%</p>
          <div className="mt-1 h-2 w-28 overflow-hidden rounded-full bg-[hsl(var(--foreground)/.15)]"><span className="block h-full bg-[hsl(var(--primary))]" style={{ width: `${view.generation * 100}%` }} /></div>
        </div>
        <div className="text-right">
          <p>STORAGE {Math.round(view.storage * 100)}%</p>
          <div className="mt-1 flex justify-end gap-1">
            {Array.from({ length: cells }, (_, index) => <span key={index} className="h-3 w-2 rounded-[2px]" style={{ background: index < lit ? '#f3c323' : 'rgba(17,24,39,.25)' }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
