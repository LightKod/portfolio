import { useEffect } from "react";

/**
 * Adds `is-visible` to every `[data-reveal]` element once its top enters the viewport
 * (or it is already above it). Runs straight from scroll/resize (no rAF/IntersectionObserver)
 * so throttled or background frames, hash jumps and restored scroll never leave content hidden.
 * Only a handful of elements are checked, and listeners detach once all are revealed.
 */
export default function useReveal() {
  useEffect(() => {
    const check = () => {
      const limit = window.innerHeight * 0.92;
      const pending = document.querySelectorAll("[data-reveal]:not(.is-visible)");
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < limit) el.classList.add("is-visible");
      });
      if (!pending.length) stop();
    };
    const stop = () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.removeEventListener("load", check);
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    window.addEventListener("load", check);
    check();
    const late = setTimeout(check, 300);
    return () => {
      clearTimeout(late);
      stop();
    };
  }, []);
}
