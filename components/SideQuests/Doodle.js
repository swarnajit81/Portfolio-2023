import React, { useEffect, useRef, useState } from "react";

const COLORS = [
  { name: "orange", value: "#D83503" },
  { name: "white", value: "#ffffff" },
];

const Doodle = () => {
  const canvasRef = useRef(null);
  const last = useRef(null);
  const [color, setColor] = useState(COLORS[0].value);
  const [touched, setTouched] = useState(false);

  // Match the bitmap to the element, keeping the drawing when it resizes.
  useEffect(() => {
    const canvas = canvasRef.current;
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!w || !h || (canvas.width === Math.round(w * dpr) && canvas.height === Math.round(h * dpr))) return;
      const copy = document.createElement("canvas");
      copy.width = canvas.width;
      copy.height = canvas.height;
      if (canvas.width && canvas.height) copy.getContext("2d").drawImage(canvas, 0, 0);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext("2d");
      if (copy.width && copy.height) ctx.drawImage(copy, 0, 0);
      ctx.scale(dpr, dpr);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  const point = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const stroke = (from, to) => {
    const ctx = canvasRef.current.getContext("2d");
    // Quick strokes go thin, slow ones go fat, like a loaded brush.
    const speed = Math.hypot(to.x - from.x, to.y - from.y);
    ctx.lineWidth = Math.max(3, 14 - speed * 0.4);
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  };

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = point(e);
    setTouched(true);
    stroke(last.current, last.current);
  };
  const move = (e) => {
    if (!last.current) return;
    const p = point(e);
    stroke(last.current, p);
    last.current = p;
  };
  const up = () => {
    last.current = null;
  };

  const clear = () => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.restore();
    setTouched(false);
  };

  return (
    <>
      {!touched && (
        <p className="absolute inset-0 grid place-items-center pointer-events-none font-playfair italic text-[1.6rem] text-[#8a8a8a]">
          blank canvas
        </p>
      )}
      <canvas
        ref={canvasRef}
        aria-label="Drawing canvas"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
      />
      <div className="absolute left-[1rem] right-[1rem] bottom-[1rem] flex items-center gap-[0.8rem] pointer-events-none">
        {COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            aria-label={`Paint in ${c.name}`}
            aria-pressed={color === c.value}
            onClick={() => setColor(c.value)}
            style={{ background: c.value }}
            className={`pointer-events-auto w-[32px] h-[32px] rounded-full ${
              color === c.value ? "outline outline-2 outline-offset-4 outline-white" : ""
            }`}
          />
        ))}
        <button
          type="button"
          onClick={clear}
          className="pointer-events-auto ml-auto text-[1rem] py-[0.4rem] hover:text-royal-orange transition-colors"
        >
          Wipe it
        </button>
      </div>
    </>
  );
};

export default Doodle;
