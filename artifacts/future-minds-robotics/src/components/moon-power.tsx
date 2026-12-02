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
  const panelAngle = Math.atan2(view.sunY - 0.7, view.sunX - 0.5) * (180 / Math.PI) + 90;
  const cells = 8;
  const lit = Math.round(view.storage * cells);
  const status = view.tracking ? 'ARRAY ON · TRACKING THE SUN' : 'ARRAY OFF · SUN ON AUTOPILOT';

  return (
    <div className="flex flex-col items-end">
      <div
        ref={stageRef}
        onPointerMove={(event) => { if (trackingRef.current) moveSun(event.clientX, event.clientY); }}
        className="relative aspect-[5/4] w-full cursor-crosshair self-stretch overflow-hidden rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[#141a33] shadow-[8px_8px_0_hsl(var(--foreground))]"
        data-testid="moon-power-stage"
        role="img"
        aria-label="Interactive model. Move the pointer to move the sun. The solar array tracks it and the base stores power for lunar night."
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[64%]" style={{ background: 'radial-gradient(120% 80% at 50% 100%, #2a3566 0%, #141a33 70%)' }} />
        {[
          [12, 18], [28, 10], [46, 16], [70, 8], [84, 20], [18, 32], [60, 28], [90, 34],
        ].map(([left, top]) => (
          <span key={`${left}-${top}`} className="absolute h-1 w-1 rounded-full bg-white/80" style={{ left: `${left}%`, top: `${top}%` }} />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-[36%]" style={{ background: 'linear-gradient(#c7b59a, #8d7b66)' }} />
        <div className="absolute bottom-[28%] left-[8%] h-10 w-24 rounded-t-full bg-[#6e5e4d]" />
        <div className="absolute bottom-[30%] right-[10%] h-16 w-28 rounded-t-full bg-[#5d4e40]" />
        <div
          className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#f3c323] bg-[#ffe38a] shadow-[0_0_40px_#f3c323]"
          style={{ left: `${view.sunX * 100}%`, top: `${view.sunY * 100}%`, opacity: day ? 1 : 0.35 }}
        />
        <div className="absolute bottom-[18%] left-1/2 w-40 -translate-x-1/2">
          <div className="mx-auto h-24 w-3 rounded-full bg-[#d7d2c6]" style={{ boxShadow: '4px 0 0 #111' }} />
          <div className="absolute left-1/2 top-1 h-16 w-28 -translate-x-1/2" style={{ transform: `translateX(-50%) rotate(${panelAngle}deg)` }}>
            <div className="grid h-full w-full grid-cols-4 gap-1 rounded-md border-[3px] border-[#111] bg-[#128f86] p-1">
              {Array.from({ length: 8 }, (_, index) => <span key={index} className="rounded-[2px] bg-[#0b3c40]" style={{ opacity: day ? 0.45 + view.generation * 0.55 : 0.3 }} />)}
            </div>
          </div>
          <div className="relative z-10 mx-auto mt-2 h-16 w-28 rounded-t-2xl border-[3px] border-[#111] bg-[#f4efe4]">
            <div className="mt-3 flex justify-center gap-2">
              <span className="h-6 w-5 rounded-sm border-2 border-[#111]" style={{ background: view.storage > 0.2 ? '#f3c323' : '#2a241c', boxShadow: view.storage > 0.2 ? '0 0 12px #f3c323' : 'none' }} />
              <span className="h-6 w-5 rounded-sm border-2 border-[#111]" style={{ background: view.storage > 0.45 ? '#f3c323' : '#2a241c', boxShadow: view.storage > 0.45 ? '0 0 12px #f3c323' : 'none' }} />
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 font-mono-custom text-[10px] tracking-[.08em] text-white">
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
      <button type="button" onClick={toggle} aria-pressed={view.tracking} className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 font-mono-custom text-[10px] shadow-[4px_4px_0_hsl(var(--foreground))]" data-testid="button-moon-power">
        <span className={`inline-block h-2 w-2 rounded-full ${view.tracking ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--accent))]'}`} />
        {status}
      </button>
    </div>
  );
}
