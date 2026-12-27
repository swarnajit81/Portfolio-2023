import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import useIsomorphicLayoutEffect from "@hooks/useIsomorphicLayoutEffect";
import useInViewTween from "@hooks/useInViewTween";

gsap.registerPlugin(ScrollTrigger);

const VerticleMarquee = ({ workSectionRef }) => {
  const marqueeLeft = useRef(null);
  const marqueeRight = useRef(null);
  const wrapper = useRef(null);
  const tweens = useRef([]);
  useInViewTween(wrapper, tweens);
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(marqueeRight.current, { y: "-1000" });
      let tween = gsap
        .to("#marqueeLeft", {
          yPercent: -208,
          repeat: -1,
          duration: 10,
          ease: "linear",
        })
        .totalProgress(0.3);

      let reverseTween = gsap
        .to("#marqueeRight", {
          yPercent: 208,
          repeat: -1,
          duration: 10,
          ease: "linear",
        })
        .totalProgress(0.3);
      tweens.current = [tween, reverseTween];
    });

    return () => ctx.revert();
  }, []);

  const generateMarquee = (text) => {
    let marqueeArr = [];
    for (let i = 0; i < 10; i++) {
      marqueeArr.push(text);
    }

    return marqueeArr;
  };

  const marqueeLeftArr = generateMarquee(`swarnajit ${new Date().getFullYear()}portfolio`);
  const marqueeRightArr = generateMarquee(`swarnajit ${new Date().getFullYear()}portfolio`);

  return (
    <div ref={wrapper} className=" h-full border-x-[1px] border-x-[white] uppercase  font-montreal flex gap-[0.5px] px-[0.5rem] text-[1.4rem] w-max">
      <div
        ref={marqueeLeft}
        className="flex flex-col gap-[15px] odd:text-royal-orange even:text-white"
      >
        {marqueeLeftArr.map((el , i) => (
          <div key={i} id="marqueeLeft" className="flex gap-[15px] flex-col">
            <span className="text-white" style={{ writingMode: "vertical-rl" }}>
              {el.split(" ")[0]}
            </span>
            <span
              className="text-royal-orange"
              style={{ writingMode: "vertical-rl" }}
            >
              {el.split(" ")[1]}
            </span>
          </div>
        ))}
      </div>
      <div
        ref={marqueeRight}
        className="flex flex-col gap-[15px] even:text-royal-orange odd:text-white"
      >
        {marqueeRightArr.map((el ,i) => (
          <div key={i} id="marqueeRight" className="flex gap-[15px] flex-col">
            <span
              className="text-royal-orange"
              style={{ writingMode: "vertical-rl" }}
            >
              {el.split(" ")[0]}
            </span>
            <span className="text-white" style={{ writingMode: "vertical-rl" }}>
              {el.split(" ")[1]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VerticleMarquee;
