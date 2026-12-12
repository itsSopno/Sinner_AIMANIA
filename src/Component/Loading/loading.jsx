import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const EASE = "expo.out";

export default function Loading({ onComplete }) {
  const loaderRef = useRef(null);
  const percentRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const [counter, setCounter] = useState(0);

  // Keep the latest callback without restarting the animation when the parent re-renders.
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 0.4 : 2;
    let startTime = null;
    let frame;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCounter(Math.floor(progress * 100));
      if (progress < 1) frame = window.requestAnimationFrame(step);
    }
    frame = window.requestAnimationFrame(step);

    const tl = gsap.timeline({ defaults: { ease: EASE } });

    tl.fromTo(
      percentRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: reduce ? 0.01 : 0.4 }
    )
      .to(percentRef.current, { opacity: 0, duration: reduce ? 0.01 : 0.3 }, duration)
      .to(
        loaderRef.current,
        reduce
          ? { autoAlpha: 0, duration: 0.01 }
          : { yPercent: -100, duration: 0.8 }
      )
      .call(() => onCompleteRef.current?.());

    return () => {
      window.cancelAnimationFrame(frame);
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={loaderRef}
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[9999] bg-[#141415] flex items-center justify-center overflow-hidden font-sans"
    >
      <div ref={percentRef} className="text-center">
        <div className="flex items-baseline justify-center gap-2" aria-hidden="true">
          <span className="humane-font min-w-[3ch] text-right text-[clamp(6rem,12vw,12rem)] leading-none tracking-[-0.03em] tabular-nums text-[#d0ff00]">
            {counter}
          </span>
          <span className="humane-font text-[clamp(2rem,4vw,4rem)] leading-none text-[#85858b]">
            %
          </span>
        </div>

        <p className="mt-4 text-[13px] leading-5 text-[#85858b]">Loading</p>
      </div>
    </div>
  );
}