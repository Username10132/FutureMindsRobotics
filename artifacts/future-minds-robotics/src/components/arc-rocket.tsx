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
          if (enabledRef.current) {
            puffsRef.current.push({ id: nextId++, x: current.x, y: current.y + 36, born: now });
            if (puffsRef.current.length > 28) puffsRef.current.splice(0, puffsRef.current.length - 28);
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
      className="relative aspect-[5/4] w-full cursor-crosshair overflow-hidden rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] shadow-[8px_8px_0_hsl(var(--foreground))]"
      style={{ background: 'linear-gradient(#7ec8de 0%, #f3d7ae 56%, #c9844a 56%, #a8643a 100%)' }}
      data-testid="arc-rocket-stage"
      role="img"
      aria-label="Interactive model rocket. Move the pointer and the rocket pitches toward it."
    >
      <svg viewBox="0 0 640 480" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M0 268 C80 250 140 290 210 268 S340 240 420 276 S540 300 640 270 L640 480 L0 480 Z" fill="#e7c49a" opacity="0.55" />
        <ellipse cx="150" cy="300" rx="70" ry="22" fill="#f8f4e8" opacity="0.55" />
        <ellipse cx="490" cy="286" rx="54" ry="16" fill="#f8f4e8" opacity="0.4" />
      </svg>
      {puffs.map((puff) => {
        const age = Math.min(1, (performance.now() - puff.born) / 700);
        return <span key={puff.id} className="absolute h-3 w-3 -translate-x-1/2 rounded-full bg-[#f3c323]" style={{ left: puff.x, top: puff.y, opacity: 1 - age, transform: `translate(-50%, 0) scale(${1 + age * 1.6})` }} />;
      })}
      <div className="absolute" style={{ left: rocket.x, top: rocket.y, transform: `translate(-50%, -50%) rotate(${rocket.angle}deg)` }}>
        <svg viewBox="0 0 90 180" className="h-40 w-auto overflow-visible" aria-hidden="true">
          <polygon points="45,4 66,52 24,52" fill="#d70b87" stroke="#1d2438" strokeWidth="5" strokeLinejoin="round" />
          <rect x="24" y="48" width="42" height="78" rx="8" fill="#f8f4e8" stroke="#1d2438" strokeWidth="5" />
          <rect x="24" y="78" width="42" height="14" fill="#13b8ca" />
          <circle cx="45" cy="68" r="8" fill="#7ec8de" stroke="#1d2438" strokeWidth="4" />
          <polygon points="24,104 4,140 24,124" fill="#13b8ca" stroke="#1d2438" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="66,104 86,140 66,124" fill="#13b8ca" stroke="#1d2438" strokeWidth="5" strokeLinejoin="round" />
          {rocket.on && (
            <>
              <polygon points="34,126 56,126 45,168" fill="#f5a14a" stroke="#1d2438" strokeWidth="4" strokeLinejoin="round" />
              <polygon points="39,126 51,126 45,150" fill="#ffe38a" />
            </>
          )}
        </svg>
      </div>
      <button
        type="button"
        onClick={() => { enabledRef.current = !enabledRef.current; setRocket((current) => ({ ...current, on: enabledRef.current })); }}
        aria-pressed={rocket.on}
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 font-mono-custom text-[10px] shadow-[3px_3px_0_hsl(var(--foreground))]"
        data-testid="button-arc-rocket"
      >
        <span className={`inline-block h-2 w-2 rounded-full ${rocket.on ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--accent))]'}`} />
        {rocket.on ? 'ROCKET ON' : 'ROCKET OFF'}
      </button>
      <p className="absolute bottom-4 left-4 font-mono-custom text-[10px] tracking-[.12em] text-[#1d2438]">ALTITUDE {altitude}</p>
    </div>
  );
}
