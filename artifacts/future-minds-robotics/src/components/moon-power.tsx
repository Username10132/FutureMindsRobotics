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
  const panelAngle = Math.atan2(view.sunY - 0.58, view.sunX - 0.5) * (180 / Math.PI) + 90;
  const cells = 8;
  const lit = Math.round(view.storage * cells);
  const status = view.tracking ? 'ARRAY ON' : 'ARRAY OFF';
  const windowFill = (threshold: number) => (view.storage > threshold ? '#f3c323' : '#2a241c');
  const stars = [
    [48, 36], [110, 70], [180, 28], [250, 64], [390, 24], [470, 58], [560, 32], [600, 88], [90, 120], [520, 110],
  ];

  return (
    <div
      ref={stageRef}
      onPointerMove={(event) => { if (trackingRef.current) moveSun(event.clientX, event.clientY); }}
      className="relative aspect-[5/4] w-full cursor-crosshair overflow-hidden rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[#141a33] shadow-[8px_8px_0_hsl(var(--foreground))]"
      data-testid="moon-power-stage"
      role="img"
      aria-label="Interactive model. Move the pointer to move the sun. The solar array tracks it and the base stores power for lunar night."
    >
      <svg viewBox="0 0 640 480" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="moon-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#10162c" />
            <stop offset="1" stopColor="#31457a" />
          </linearGradient>
        </defs>
        <rect width="640" height="480" fill="url(#moon-sky)" />
        {stars.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#f8f4e8" opacity="0.85" />)}
        <path d="M0 292 C90 250 150 330 240 292 S390 240 470 300 S580 340 640 292 L640 480 L0 480 Z" fill="#b7a48a" />
        <path d="M0 330 C100 300 180 360 280 330 S430 300 520 348 S600 360 640 330 L640 480 L0 480 Z" fill="#8d7b66" />
        <ellipse cx="120" cy="360" rx="54" ry="18" fill="#6e5e4d" />
        <ellipse cx="520" cy="348" rx="70" ry="24" fill="#5d4e40" />
        <ellipse cx="300" cy="400" rx="36" ry="10" fill="#5d4e40" opacity="0.45" />
        <rect x="312" y="188" width="16" height="124" rx="4" fill="#f8f4e8" stroke="#1d2438" strokeWidth="4" />
        <g transform={`rotate(${panelAngle} 320 188)`}>
          <rect x="248" y="152" width="144" height="72" rx="10" fill="#128f86" stroke="#1d2438" strokeWidth="5" />
          {Array.from({ length: 8 }, (_, index) => {
            const col = index % 4;
            const row = Math.floor(index / 4);
            return <rect key={index} x={258 + col * 32} y={162 + row * 30} width="26" height="22" rx="3" fill="#0b3c40" opacity={day ? 0.45 + view.generation * 0.55 : 0.35} />;
          })}
        </g>
        <g>
          <rect x="246" y="318" width="148" height="78" rx="16" fill="#1d2438" transform="translate(5 6)" />
          <rect x="246" y="312" width="148" height="78" rx="18" fill="#f8f4e8" stroke="#1d2438" strokeWidth="5" />
          <rect x="246" y="336" width="148" height="16" fill="#d70b87" />
          <rect x="268" y="328" width="28" height="22" rx="4" fill={windowFill(0.2)} stroke="#1d2438" strokeWidth="4" />
          <rect x="344" y="328" width="28" height="22" rx="4" fill={windowFill(0.45)} stroke="#1d2438" strokeWidth="4" />
          <rect x="304" y="352" width="32" height="38" rx="4" fill="#13b8ca" stroke="#1d2438" strokeWidth="4" />
        </g>
        <g transform={`translate(${view.sunX * 640} ${view.sunY * 480})`} opacity={day ? 1 : 0.4}>
          <circle r="42" fill="#f3c323" opacity="0.28" />
          <circle r="26" fill="#ffe38a" stroke="#1d2438" strokeWidth="5" />
          <circle r="7" fill="#f5a14a" stroke="#1d2438" strokeWidth="3" />
        </g>
      </svg>
      <button type="button" onClick={toggle} aria-pressed={view.tracking} className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 font-mono-custom text-[10px] shadow-[3px_3px_0_hsl(var(--foreground))]" data-testid="button-moon-power">
        <span className={`inline-block h-2 w-2 rounded-full ${view.tracking ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--accent))]'}`} />
        {status}
      </button>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 font-mono-custom text-[10px] tracking-[.08em] text-[#f8f4e8]">
        <div>
          <p>GENERATION {Math.round(view.generation * 100)}%</p>
          <div className="mt-1 h-2 w-28 overflow-hidden rounded-full bg-white/20"><span className="block h-full bg-[#13b8ca]" style={{ width: `${view.generation * 100}%` }} /></div>
        </div>
        <div className="text-right">
          <p>STORAGE {Math.round(view.storage * 100)}%</p>
          <div className="mt-1 flex justify-end gap-1">
            {Array.from({ length: cells }, (_, index) => <span key={index} className="h-3 w-2 rounded-[2px]" style={{ background: index < lit ? '#f3c323' : 'rgba(255,255,255,.25)' }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
