import { AppContext } from "@context/AppContext";
import { useEffect, useContext, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const Cursor = () => {
  const { cursorStyle } = useContext(AppContext);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Ring lags behind with spring physics — fluid feel
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const mouseRef = useRef({ x: -100, y: -100, vx: 0, vy: 0, lastX: -100, lastY: -100 });
  const canvasRef = useRef(null);

  // Track mouse into MotionValues + ref (no React state = no re-renders)
  useEffect(() => {
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const m = mouseRef.current;
      m.vx = e.clientX - m.lastX;
      m.vy = e.clientY - m.lastY;
      m.lastX = e.clientX;
      m.lastY = e.clientY;
      m.x = e.clientX;
      m.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  // Canvas ember trail: paint and fade. Runs only while there is a trail to
  // draw, then sleeps until the mouse moves again.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      // Soft glow: full retina resolution costs 4x and looks the same.
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Pre-rendered glow, so no gradient is built per dot.
    const R = 32;
    const glow = document.createElement("canvas");
    glow.width = glow.height = R * 2;
    const g = glow.getContext("2d");
    const grad = g.createRadialGradient(R, R, 0, R, R, R);
    grad.addColorStop(0, "rgba(216,53,3,1)");
    grad.addColorStop(0.4, "rgba(216,53,3,0.3)");
    grad.addColorStop(1, "rgba(216,53,3,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, R * 2, R * 2);

    let frame = 0;
    let idleFrames = 0;
    let lastX = null;
    let lastY = null;

    const draw = () => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const m = mouseRef.current;
      const dist = Math.hypot(m.x - lastX, m.y - lastY);
      if (dist > 0.5) {
        idleFrames = 0;
        ctx.globalCompositeOperation = "lighter";
        const speed = Math.min(Math.hypot(m.vx, m.vy), 60);
        const size = 2 + speed * 0.08;
        const alpha = 0.35 + Math.min(speed / 40, 0.45);
        const steps = Math.min(40, Math.max(1, Math.floor(dist / 6)));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const px = lastX + (m.x - lastX) * t;
          const py = lastY + (m.y - lastY) * t;
          const r = size * 4;
          ctx.globalAlpha = alpha;
          ctx.drawImage(glow, px - r, py - r, r * 2, r * 2);
          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = "rgb(255,180,120)";
          ctx.beginPath();
          ctx.arc(px, py, size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
        lastX = m.x;
        lastY = m.y;
      } else {
        idleFrames += 1;
      }

      if (idleFrames > 45) {
        // Fading never quite reaches zero; wipe the residue and sleep.
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(draw);
    };

    const wake = (e) => {
      if (lastX === null) {
        lastX = e.clientX;
        lastY = e.clientY;
      }
      if (!frame) {
        idleFrames = 0;
        frame = requestAnimationFrame(draw);
      }
    };
    window.addEventListener("mousemove", wake);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const isHovered = cursorStyle === "hovered";

  return (
    <>
      {/* Ember trail canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9997] hidden lg:block"
      />

      {/* Outer ring — spring-lagged */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? "7rem" : "2.4rem",
          height: isHovered ? "7rem" : "2.4rem",
          borderColor: isHovered ? "rgba(216,53,3,1)" : "rgba(255,255,255,0.7)",
          backgroundColor: isHovered ? "rgba(216,53,3,0.12)" : "rgba(216,53,3,0)",
        }}
        transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 border-[1.5px] rounded-full pointer-events-none z-[9998] hidden lg:flex items-center justify-center"
      >
        <motion.p
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.6 }}
          transition={{ duration: 0.25 }}
          className="text-white uppercase text-[0.8rem] text-center leading-[1] font-montreal pointer-events-none"
        >
          open<br />link
        </motion.p>
      </motion.div>

      {/* Inner dot — instant follow, orange ember core */}
      <motion.div
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          opacity: isHovered ? 0 : 1,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="fixed left-0 top-0 w-[7px] h-[7px] rounded-full pointer-events-none z-[9999] hidden lg:block"
        aria-hidden
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "#D83503",
            boxShadow: "0 0 8px 2px rgba(216,53,3,0.7), 0 0 18px 4px rgba(216,53,3,0.25)",
          }}
        />
      </motion.div>
    </>
  );
};

export default Cursor;
