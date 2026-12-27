import { useEffect } from "react";

// Pauses looping GSAP tweens while their element is off screen.
const useInViewTween = (elementRef, tweensRef) => {
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      tweensRef.current.forEach((t) =>
        entry.isIntersecting ? t.play() : t.pause()
      );
    });
    io.observe(elementRef.current);
    return () => io.disconnect();
  }, [elementRef, tweensRef]);
};

export default useInViewTween;
