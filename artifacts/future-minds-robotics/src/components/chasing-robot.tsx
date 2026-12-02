import { useEffect, useRef, useState } from 'react';

type Point = { x: number; y: number };
type TrackSegment = { id: number; leftStart: Point; leftEnd: Point; rightStart: Point; rightEnd: Point; born: number; opacity: number };
type RobotMode = 'on' | 'returning' | 'parked';

export function ChasingRobot() {
  const [bot, setBot] = useState({ x: 0, y: 0, angle: 0, ready: false });
  const [mode, setMode] = useState<RobotMode>('on');
  const [tracks, setTracks] = useState<TrackSegment[]>([]);
  const currentRef = useRef<Point>({ x: 0, y: 0 });
  const targetRef = useRef<Point>({ x: 0, y: 0 });
  const pointerRef = useRef<Point>({ x: 0, y: 0 });
  const startRef = useRef<Point>({ x: 0, y: 0 });
  const trackRef = useRef<TrackSegment[]>([]);
  const headingRef = useRef(0);
  const enabledRef = useRef(true);
  const modeRef = useRef<RobotMode>('on');

  useEffect(() => {
    const start = { x: window.innerWidth * 0.73, y: window.scrollY + window.innerHeight * 0.43 };
    startRef.current = start;
    pointerRef.current = { x: start.x, y: start.y - window.scrollY };
    currentRef.current = start;
    targetRef.current = start;
    setBot({ ...start, angle: 0, ready: true });

    let frame = 0;
    let nextId = 0;
    let lastPaint = 0;
    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY };
      if (enabledRef.current) targetRef.current = { x: event.clientX + window.scrollX, y: event.clientY + window.scrollY };
    };
    const handleScroll = () => {
      if (enabledRef.current) targetRef.current = { x: pointerRef.current.x + window.scrollX, y: pointerRef.current.y + window.scrollY };
    };
    const update = (now: number) => {
      const current = currentRef.current;
      const target = enabledRef.current ? targetRef.current : startRef.current;
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      const distance = Math.hypot(dx, dy);
      let moved = 0;

      if (distance > 0.2) {
        const step = Math.min(5.2, distance * 0.055);
        const next = { x: current.x + (dx / distance) * step, y: current.y + (dy / distance) * step };
        const moveX = next.x - current.x;
        const moveY = next.y - current.y;
        moved = Math.hypot(moveX, moveY);
        const normal = { x: -moveY / moved, y: moveX / moved };
        const wheelGap = window.innerWidth < 640 ? 34 : 45;
        trackRef.current.push({
          id: nextId++,
          leftStart: { x: current.x + normal.x * wheelGap, y: current.y + normal.y * wheelGap },
          leftEnd: { x: next.x + normal.x * wheelGap, y: next.y + normal.y * wheelGap },
          rightStart: { x: current.x - normal.x * wheelGap, y: current.y - normal.y * wheelGap },
          rightEnd: { x: next.x - normal.x * wheelGap, y: next.y - normal.y * wheelGap },
          born: now,
          opacity: 0.62,
        });
        if (trackRef.current.length > 260) trackRef.current.splice(0, trackRef.current.length - 260);
        currentRef.current = next;
        headingRef.current = Math.atan2(moveY, moveX) * (180 / Math.PI) + 90;
      }

      if (!enabledRef.current && distance < 1.2 && modeRef.current !== 'parked') {
        modeRef.current = 'parked';
        setMode('parked');
      }
      trackRef.current = trackRef.current.filter((segment) => now - segment.born < 900);
      const visibleTracks = trackRef.current.map((segment) => {
        const age = now - segment.born;
        const fade = age < 520 ? 1 : Math.max(0, 1 - (age - 520) / 380);
        return { ...segment, opacity: segment.opacity * fade };
      });
      if (moved > 0.2 || now - lastPaint > 24) {
        setBot({ ...currentRef.current, angle: headingRef.current, ready: true });
        setTracks(visibleTracks);
        lastPaint = now;
      }
      frame = requestAnimationFrame(update);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    frame = requestAnimationFrame(update);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggleRobot = () => {
    const nextEnabled = !enabledRef.current;
    enabledRef.current = nextEnabled;
    if (nextEnabled) {
      modeRef.current = 'on';
      setMode('on');
      targetRef.current = { x: pointerRef.current.x + window.scrollX, y: pointerRef.current.y + window.scrollY };
    } else {
      modeRef.current = 'returning';
      setMode('returning');
      targetRef.current = startRef.current;
    }
  };
  const isOn = mode === 'on';
  const status = isOn ? 'BOT ON · FOLLOWING CURSOR' : mode === 'returning' ? 'BOT OFF · RETURNING' : 'BOT OFF · PARKED AT START';

  return (
    <>
      <svg className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible" aria-hidden="true">
        {tracks.map((segment) => <g key={segment.id} opacity={segment.opacity}>
          <line x1={segment.leftStart.x} y1={segment.leftStart.y} x2={segment.leftEnd.x} y2={segment.leftEnd.y} stroke="hsl(var(--foreground) / .48)" strokeWidth="4" strokeLinecap="round" />
          <line x1={segment.rightStart.x} y1={segment.rightStart.y} x2={segment.rightEnd.x} y2={segment.rightEnd.y} stroke="hsl(var(--foreground) / .48)" strokeWidth="4" strokeLinecap="round" />
        </g>)}
      </svg>
      {bot.ready && <div className="pointer-events-none absolute left-0 top-0 z-30" style={{ left: bot.x, top: bot.y, transform: `translate(-50%, -50%) rotate(${bot.angle}deg)` }}>
        <svg viewBox="0 0 240 180" className="h-auto w-32 overflow-visible sm:w-40" role="img" aria-label="Small overhead LEGO SPIKE Prime driving base chasing the cursor">
          <ellipse cx="120" cy="153" rx="86" ry="10" fill="hsl(var(--foreground) / .2)" />
          <circle cx="50" cy="90" r="35" fill="#111827" stroke="hsl(var(--foreground))" strokeWidth="5" />
          <path d="M50 57 A33 33 0 0 1 50 123" fill="none" stroke="#13b8ca" strokeWidth="12" />
          <circle cx="50" cy="90" r="17" fill="#111827" stroke="#13b8ca" strokeWidth="4" />
          <path d="M50 76 V104 M36 90 H64" stroke="#d70b87" strokeWidth="5" strokeLinecap="round" />
          <circle cx="190" cy="90" r="35" fill="#111827" stroke="hsl(var(--foreground))" strokeWidth="5" />
          <path d="M190 57 A33 33 0 0 1 190 123" fill="none" stroke="#13b8ca" strokeWidth="12" />
          <circle cx="190" cy="90" r="17" fill="#111827" stroke="#13b8ca" strokeWidth="4" />
          <path d="M190 76 V104 M176 90 H204" stroke="#d70b87" strokeWidth="5" strokeLinecap="round" />
          <rect x="53" y="39" width="134" height="102" rx="16" fill="#111827" transform="translate(4 6)" />
          <rect x="53" y="33" width="134" height="102" rx="16" fill="#d70b87" stroke="hsl(var(--foreground))" strokeWidth="6" />
          <rect x="62" y="41" width="116" height="12" rx="6" fill="#f23aa0" />
          <rect x="62" y="115" width="116" height="12" rx="6" fill="#f23aa0" />
          <rect x="77" y="43" width="86" height="82" rx="11" fill="#f8f4e8" stroke="hsl(var(--foreground))" strokeWidth="6" />
          <rect x="82" y="94" width="76" height="25" rx="4" fill="#f3c323" />
          <circle cx="120" cy="63" r="9" fill="#d8d3c6" stroke="hsl(var(--foreground))" strokeWidth="4" />
          <circle cx="120" cy="63" r="3" fill="#111827" />
          <rect x="43" y="63" width="15" height="54" rx="6" fill="#11b7c9" stroke="hsl(var(--foreground))" strokeWidth="5" />
          <rect x="182" y="63" width="15" height="54" rx="6" fill="#11b7c9" stroke="hsl(var(--foreground))" strokeWidth="5" />
          <rect x="73" y="20" width="94" height="13" rx="6" fill="#d70b87" stroke="hsl(var(--foreground))" strokeWidth="5" />
          <rect x="73" y="135" width="94" height="13" rx="6" fill="#d70b87" stroke="hsl(var(--foreground))" strokeWidth="5" />
          <circle cx="65" cy="26" r="6" fill="#ef3b32" stroke="hsl(var(--foreground))" strokeWidth="3" />
          <circle cx="175" cy="26" r="6" fill="#ef3b32" stroke="hsl(var(--foreground))" strokeWidth="3" />
          <circle cx="65" cy="142" r="6" fill="#ef3b32" stroke="hsl(var(--foreground))" strokeWidth="3" />
          <circle cx="175" cy="142" r="6" fill="#ef3b32" stroke="hsl(var(--foreground))" strokeWidth="3" />
          <circle cx="76" cy="57" r="7" fill="#c6cbd1" stroke="hsl(var(--foreground))" strokeWidth="3" />
          <circle cx="164" cy="57" r="7" fill="#c6cbd1" stroke="hsl(var(--foreground))" strokeWidth="3" />
        </svg>
      </div>}
      <button type="button" onClick={toggleRobot} aria-pressed={isOn} className="pointer-events-auto fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--card))] px-3 py-2 font-mono-custom text-[10px] font-medium shadow-[4px_4px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-0.5" title={isOn ? 'Deactivate the robot' : 'Activate the robot'}>
        <span className={`inline-block h-2 w-2 rounded-full ${isOn ? 'bg-[hsl(var(--primary))]' : 'bg-[hsl(var(--accent))]'}`} />
        <span className="sm:hidden">{isOn ? 'ON · TURN OFF' : mode === 'returning' ? 'OFF · RETURNING' : 'OFF · TURN ON'}</span>
        <span className="hidden sm:inline">{status}</span>
      </button>
    </>
  );
}
