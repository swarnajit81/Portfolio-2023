import useIsomorphicLayoutEffect from "@hooks/useIsomorphicLayoutEffect";
import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { gsap } from "gsap/dist/gsap";
import dynamic from "next/dynamic";
import { AppContext } from "@context/AppContext";

const ShaderImage = dynamic(() => import("../ShaderImage/ShaderImage"), {
  ssr: false,
});

const LandingSection = () => {
  const firstPara = useRef(null);
  const secondPara = useRef(null);
  const thirdPara = useRef(null);
  const line1 = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  // This tree is only hidden on phones, not unmounted, so gate the WebGL here.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { setShaderReady } = useContext(AppContext);
  const handleShaderReady = useCallback(() => setShaderReady(true), [
    setShaderReady,
  ]);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Editorial line-reveal: text slides up from behind overflow mask
      gsap.from([line1.current, firstPara.current, secondPara.current], {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.1,
        ease: "expo.out",
        delay: 0.2,
      });

      // Slide lines to their offset positions simultaneously
      gsap.to(firstPara.current, {
        x: "-50%",
        duration: 1.6,
        delay: 0.2,
        ease: "expo.inOut",
      });
      gsap.to(secondPara.current, {
        x: "8%",
        duration: 1.6,
        delay: 0.2,
        ease: "expo.inOut",
      });

      // Subtitle fade + drift up
      gsap.from(thirdPara.current, {
        autoAlpha: 0,
        y: 16,
        duration: 1,
        delay: 0.9,
        ease: "expo.out",
      });
      gsap.to(thirdPara.current, {
        left: "50%",
        duration: 1.6,
        delay: 0.2,
        ease: "expo.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center font-montreal relative">
      <div className="flex pointer-events-none mix-blend-difference flex-col text-[7vw] items-center uppercase leading-[6.5vw] font-[500] z-10">
        <div >
          <p ref={line1}>Senior</p>
        </div>
        <div >
          <p ref={firstPara}>front-end</p>
        </div>
        <div >
          <p ref={secondPara}>engineer</p>
        </div>
        <div ref={thirdPara} className="text-[1.2vw] leading-[1.5vw] relative">
          {" "}
          Welcome to{" "}
          <span className="italic lowercase font-playfair">my</span>{" "}
          {new Date().getFullYear()}{" "}
          <span className="italic lowercase font-playfair">portfolio</span>
        </div>
      </div>

      {isDesktop && <ShaderImage onReady={handleShaderReady} />}
    </div>
  );
};

export default LandingSection;
