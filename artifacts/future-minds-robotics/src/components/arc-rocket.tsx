import { useEffect, useRef, useState } from 'react';

type Point = { x: number; y: number };
type Puff = { id: number; x: number; y: number; born: number };

export function ArcRocket() {
  const stageRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef<Point>({ x: 180, y: 280 });
  const targetRef = useRef<Point>({ x: 180, y: 160 });
  const headingRef = useRef(-90);
  const enabledRef = useRef(true);
  const puffsRef = useRef<Puff[]>([]);
  const [rocket, setRocket] = useState({ x: 180, y: 280, angle: -8, on: true });
  const [puffs, setPuffs] = useState<Puff[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const rect = stage.getBoundingClientRect();
    const start = { x: rect.width * 0.5, y: rect.height * 0.72 };
    currentRef.current = start;
    targetRef.current = { x: start.x, y: rect.height * 0.28 };
    let frame = 0;
    let nextId = 0;
    let lastPaint = 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = (now: number) => {
      if (!reduce) {
        const current = currentRef.current;
        const target = targetRef.current;
        const dx = target.x - current.x;
        const dy = target.y - current.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0.6) {
          const step = Math.min(4.4, distance * 0.06);
          const next = { x: current.x + (dx / distance) * step, y: current.y + (dy / distance) * step };
          const moveX = next.x - current.x;
          const moveY = next.y - current.y;
          headingRef.current = Math.atan2(moveX, -moveY) * (180 / Math.PI);
          if (enabledRef.current && nextId === 0) {
            nextId = 1;
          }
          currentRef.current = next;
        }
      }
      puffsRef.current = puffsRef.current.filter((puff) => now - puff.born < 700);
      if (now - lastPaint > 24) {
        const height = stageRef.current?.clientHeight ?? 1;
        const altitude = Math.round((1 - currentRef.current.y / height) * 120);
        setRocket({ x: currentRef.current.x, y: currentRef.current.y, angle: headingRef.current, on: enabledRef.current });
        setPuffs(puffsRef.current.map((puff) => ({ ...puff })));
        stage.dataset.altitude = String(Math.max(0, altitude));
        lastPaint = now;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  const aim = (clientX: number, clientY: number) => {
    if (!enabledRef.current) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    targetRef.current = {
      x: Math.min(rect.width - 36, Math.max(36, clientX - rect.left)),
      y: Math.min(rect.height - 48, Math.max(48, clientY - rect.top)),
    };
  };

  const altitude = stageRef.current ? Math.max(0, Math.round((1 - rocket.y / (stageRef.current.clientHeight || 1)) * 120)) : 0;

  return (
    <div
      ref={stageRef}
      onPointerMove={(event) => aim(event.clientX, event.clientY)}
      className="relative aspect-[4/3] w-full cursor-crosshair overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] sm:aspect-[5/4]"
      data-testid="arc-rocket-stage"
      role="group"
      aria-label="Interactive model rocket. Move the pointer and the rocket pitches toward it."
    >
      <svg viewBox="0 0 640 480" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <line x1="48" y1="400" x2="592" y2="400" stroke="#1a1814" strokeWidth="1" />
      </svg>
      {puffs.map((puff) => {
        const age = Math.min(1, (performance.now() - puff.born) / 700);
        return <span key={puff.id} className="absolute h-1.5 w-1.5 rounded-full bg-[hsl(var(--foreground))]" style={{ left: puff.x, top: puff.y, opacity: 0.35 * (1 - age), transform: `translate(-50%, 0) scale(${1 + age})` }} />;
      })}
      <div className="pointer-events-none absolute" style={{ left: rocket.x, top: rocket.y, transform: `translate(-50%, -50%) rotate(${rocket.angle}deg)` }}>
        <svg viewBox="0 0 90 180" className="h-40 w-auto overflow-visible sm:h-64" aria-hidden="true">
          <polygon points="45,6 62,48 28,48" fill="#1c4a38" />
          <rect x="28" y="48" width="34" height="78" fill="#f7f4ee" stroke="#1a1814" strokeWidth="1.5" />
          <circle cx="45" cy="72" r="6" fill="none" stroke="#1a1814" strokeWidth="1.25" />
          <polygon points="28,100 12,140 28,126" fill="none" stroke="#1a1814" strokeWidth="1.5" />
          <polygon points="62,100 78,140 62,126" fill="none" stroke="#1a1814" strokeWidth="1.5" />
        </svg>
      </div>
      <button
        type="button"
        onClick={() => { enabledRef.current = !enabledRef.current; setRocket((current) => ({ ...current, on: enabledRef.current })); }}
        aria-pressed={rocket.on}
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-[11px] font-semibold tracking-wide"
        data-testid="button-arc-rocket"
      >
        <span className={`inline-block h-2 w-2 rounded-full ${rocket.on ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--accent))]'}`} />
        {rocket.on ? 'Tracking' : 'Paused'}
      </button>
      <p className="absolute bottom-3 left-4 text-xs font-semibold tracking-wide">Altitude {altitude}</p>
    </div>
  );
}
