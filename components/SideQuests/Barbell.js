import React, { useState } from "react";
import { motion, useAnimation } from "framer-motion";

const MAX_PLATES = 5;
const PLATES = [
  { h: 150, w: 16, fill: "#D83503" },
  { h: 150, w: 16, fill: "#ffffff" },
  { h: 124, w: 14, fill: "#D83503" },
  { h: 98, w: 12, fill: "#ffffff" },
  { h: 74, w: 10, fill: "#D83503" },
];

const cheer = (reps) => {
  if (!reps) return "Bar's loaded with nothing. Go on.";
  if (reps < 5) return "Warm-up sets count.";
  if (reps < 10) return "Light weight.";
  if (reps < 15) return "Two more. It's always two more.";
  if (reps < 25) return "Someone film this.";
  return "Leg day is still tomorrow.";
};

const Barbell = () => {
  const [reps, setReps] = useState(0);
  const controls = useAnimation();
  const loaded = Math.min(MAX_PLATES, Math.floor(reps / 5));

  const lift = () => {
    setReps((r) => r + 1);
    // Heavier bar, slower rep.
    controls.start({
      y: [0, -70, -70, 0],
      transition: { duration: 0.55 + loaded * 0.13, times: [0, 0.4, 0.55, 1], ease: "easeInOut" },
    });
  };

  let offset = 0;
  const plates = PLATES.slice(0, loaded).map((p) => {
    const at = offset;
    offset += p.w + 2;
    return { ...p, at };
  });

  return (
    <div className="absolute inset-0">
      <p aria-hidden className="absolute inset-x-0 top-[1rem] text-center text-[6rem] leading-[1] font-[500] tabular-nums text-[#4a4a4a] pointer-events-none">
        {reps}
      </p>
      <p role="status" className="absolute inset-x-[1rem] top-[8rem] text-center text-[1.1rem] pointer-events-none">
        {cheer(reps)}
      </p>
      <button
        type="button"
        onClick={lift}
        aria-label="Lift the bar"
        className="absolute inset-0 w-full h-full flex items-end justify-center pb-[0.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-royal-orange"
      >
        <motion.svg animate={controls} viewBox="0 0 400 160" className="w-[92%] max-h-[55%]" aria-hidden>
          <rect x="10" y="76" width="380" height="8" rx="4" fill="#c9c9c9" />
          <rect x="102" y="70" width="8" height="20" fill="#c9c9c9" />
          <rect x="290" y="70" width="8" height="20" fill="#c9c9c9" />
          {plates.map((p, i) => (
            <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <rect x={100 - p.at - p.w} y={80 - p.h / 2} width={p.w} height={p.h} rx="3" fill={p.fill} />
              <rect x={300 + p.at} y={80 - p.h / 2} width={p.w} height={p.h} rx="3" fill={p.fill} />
            </motion.g>
          ))}
        </motion.svg>
      </button>
    </div>
  );
};

export default Barbell;
