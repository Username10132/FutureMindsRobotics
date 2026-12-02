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
    <div className="flex flex-col items-end">
      <div
        ref={stageRef}
        onPointerMove={(event) => aim(event.clientX, event.clientY)}
        className="relative aspect-[5/4] w-full cursor-crosshair self-stretch overflow-hidden rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] shadow-[8px_8px_0_hsl(var(--foreground))]"
        style={{ background: 'linear-gradient(#8fd4e6 0%, #f6d7b0 58%, #c9844a 58%, #a8643a 100%)' }}
        data-testid="arc-rocket-stage"
        role="img"
        aria-label="Interactive model rocket. Move the pointer and the rocket pitches toward it."
      >
        <div className="absolute bottom-[34%] left-[6%] h-16 w-28 rounded-t-full bg-white/50" />
        <div className="absolute bottom-[38%] right-[12%] h-10 w-20 rounded-t-full bg-white/40" />
        {puffs.map((puff) => {
          const age = Math.min(1, (performance.now() - puff.born) / 700);
          return <span key={puff.id} className="absolute h-3 w-3 -translate-x-1/2 rounded-full bg-[#f3c323]" style={{ left: puff.x, top: puff.y, opacity: 1 - age, transform: `translate(-50%, 0) scale(${1 + age})` }} />;
        })}
        <div className="absolute" style={{ left: rocket.x, top: rocket.y, transform: `translate(-50%, -50%) rotate(${rocket.angle}deg)` }}>
          <svg viewBox="0 0 80 160" className="h-36 w-auto overflow-visible" aria-hidden="true">
            <polygon points="40,6 58,48 22,48" fill="#e15a9a" stroke="#1d2438" strokeWidth="4" strokeLinejoin="round" />
            <rect x="22" y="46" width="36" height="72" rx="6" fill="#f7f1e4" stroke="#1d2438" strokeWidth="4" />
            <rect x="22" y="78" width="36" height="12" fill="#128f86" />
            <circle cx="40" cy="66" r="7" fill="#8fd4e6" stroke="#1d2438" strokeWidth="3" />
            <polygon points="22,100 6,128 22,118" fill="#128f86" stroke="#1d2438" strokeWidth="4" strokeLinejoin="round" />
            <polygon points="58,100 74,128 58,118" fill="#128f86" stroke="#1d2438" strokeWidth="4" strokeLinejoin="round" />
            {rocket.on && <polygon points="32,120 48,120 40,152" fill="#f5a14a" stroke="#1d2438" strokeWidth="3" />}
          </svg>
        </div>
        <p className="absolute bottom-4 left-4 font-mono-custom text-[10px] tracking-[.12em] text-[#1d2438]">ALTITUDE {altitude}</p>
      </div>
      <button
        type="button"
        onClick={() => { enabledRef.current = !enabledRef.current; setRocket((current) => ({ ...current, on: enabledRef.current })); }}
        aria-pressed={rocket.on}
        className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 font-mono-custom text-[10px] shadow-[4px_4px_0_hsl(var(--foreground))]"
        data-testid="button-arc-rocket"
      >
        <span className={`inline-block h-2 w-2 rounded-full ${rocket.on ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--accent))]'}`} />
        {rocket.on ? 'ROCKET ON · FOLLOWING CURSOR' : 'ROCKET OFF · HOLDING'}
      </button>
    </div>
  );
}
