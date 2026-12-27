import React, { useEffect, useId, useRef, useState } from "react";

const SIZE = 84;
const GRAVITY = 1500; // px/s²
const KEY = "swarnajit-keepy-uppy-best";

const line = (count, best, live) => {
  if (live) return "";
  if (!count) return best ? `Your best: ${best}` : "";
  if (count < 5) return "First touch needs work.";
  if (count < 15) return "Decent. You'd make the bench.";
  if (count < 30) return "Okay, you can start on Sunday.";
  return "Agent's number, please.";
};

const KeepyUppy = () => {
  const clipId = `ball-${useId().replace(/:/g, "")}`;
  const boxRef = useRef(null);
  const ballRef = useRef(null);
  const frame = useRef(0);
  const s = useRef({ x: 0, y: 0, vx: 0, vy: 0, r: 0, live: false, n: 0 });
  const [count, setCount] = useState(0);
  const [best, setBest] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    try {
      setBest(Number(window.localStorage.getItem(KEY)) || 0);
    } catch (e) {
      // Storage can be blocked; the game works without a saved best.
    }
    return () => cancelAnimationFrame(frame.current);
  }, []);

  // x is the offset from centre, y is height above the floor.
  const paint = () => {
    const b = s.current;
    ballRef.current.style.transform = `translate(${b.x}px, ${-b.y}px) rotate(${b.r}deg)`;
  };

  const drop = () => {
    const b = s.current;
    b.live = false;
    setLive(false);
    setBest((prev) => {
      const next = Math.max(prev, b.n);
      try {
        window.localStorage.setItem(KEY, String(next));
      } catch (e) {
        // Ignore: see above.
      }
      return next;
    });
  };

  const run = () => {
    let then = performance.now();
    const tick = (now) => {
      const b = s.current;
      const dt = Math.min((now - then) / 1000, 0.032);
      then = now;
      const maxX = Math.max(0, (boxRef.current.clientWidth - SIZE) / 2);
      const maxY = Math.max(0, boxRef.current.clientHeight - SIZE);
      b.vy -= GRAVITY * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.r += b.vx * dt * 1.4;
      if (Math.abs(b.x) > maxX) {
        b.x = Math.sign(b.x) * maxX;
        b.vx *= -0.8;
      }
      if (b.y > maxY) {
        b.y = maxY;
        b.vy *= -0.3;
      }
      if (b.y <= 0) {
        b.y = 0;
        paint();
        drop();
        return;
      }
      paint();
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const kick = (side) => {
    const b = s.current;
    const starting = !b.live;
    if (starting) b.n = 0;
    b.n += 1;
    b.live = true;
    // Enough lift to use most of the box, whatever its height.
    const room = Math.max(120, boxRef.current.clientHeight - SIZE - b.y);
    b.vy = Math.min(820, Math.sqrt(2 * GRAVITY * room * 0.85));
    b.vx = side * 260 + (Math.random() - 0.5) * 120;
    b.y = Math.max(b.y, 1);
    setCount(b.n);
    if (starting) {
      setLive(true);
      run();
    }
  };

  const onPointerDown = (e) => {
    const r = ballRef.current.getBoundingClientRect();
    // Hit the left side of the ball and it flies right.
    kick(-((e.clientX - r.left) / r.width - 0.5) * 2);
  };
  const onKeyDown = (e) => {
    if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    kick(0);
  };

  return (
    <div ref={boxRef} className="absolute inset-0">
      <p aria-hidden className="absolute inset-x-0 top-[1rem] text-center text-[6rem] leading-[1] font-[500] tabular-nums text-[#4a4a4a] pointer-events-none">
        {count}
      </p>
      <p role="status" className="absolute inset-x-[1rem] top-[8rem] text-center text-[1.1rem] pointer-events-none">
        {line(count, best, live)}
      </p>
      <button
        ref={ballRef}
        type="button"
        aria-label="Kick the ball"
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        style={{ width: SIZE, height: SIZE, marginLeft: -SIZE / 2 }}
        className="absolute left-1/2 bottom-0 rounded-full touch-none will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-orange"
      >
        <svg viewBox="0 0 100 100" className="block w-full h-full" aria-hidden>
          <defs>
            <clipPath id={clipId}>
              <circle cx="50" cy="50" r="48" />
            </clipPath>
          </defs>
          <circle cx="50" cy="50" r="48" fill="#fff" />
          <g clipPath={`url(#${clipId})`} stroke="#000" strokeWidth="2.5" strokeLinejoin="round">
            {[0, 72, 144, 216, 288].map((a) => (
              <g key={a} transform={`rotate(${a} 50 50)`}>
                <path d="M50 33V14" />
                <path d="M50 14 32 7 38-8H62L68 7Z" fill="#000" />
                <path d="M32 7 17 26" fill="none" />
                <path d="M68 7 83 26" fill="none" />
              </g>
            ))}
            <path d="M50 33 66.2 44.7 60 63.8H40L33.8 44.7Z" fill="#D83503" />
          </g>
        </svg>
      </button>
    </div>
  );
};

export default KeepyUppy;
