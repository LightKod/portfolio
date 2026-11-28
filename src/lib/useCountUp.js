import { useEffect, useState } from "react";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts from 0 to `target` with an ease-out curve after `delay` ms. Jumps straight to `target` for reduced motion. */
export default function useCountUp(target, { duration = 1200, delay = 0 } = {}) {
  const [value, setValue] = useState(() => (reducedMotion() ? target : 0));

  useEffect(() => {
    if (reducedMotion()) {
      setValue(target);
      return;
    }
    let frame;
    let start;
    const tick = (now) => {
      start ??= now;
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const timer = setTimeout(() => (frame = requestAnimationFrame(tick)), delay);
    // Safety net: never leave the number stuck below its real value.
    const settle = setTimeout(() => setValue(target), delay + duration + 400);
    return () => {
      clearTimeout(timer);
      clearTimeout(settle);
      cancelAnimationFrame(frame);
    };
  }, [target, duration, delay]);

  return value;
}
