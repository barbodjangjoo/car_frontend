import { useEffect, useRef } from "react";

export function useLandingMotion() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const updateScroll = () => {
      if (
        reducedMotion.matches ||
        document.documentElement.classList.contains("reduce-motion")
      )
        return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        element.style.setProperty("--scroll", String(Math.min(window.scrollY, 900))),
      );
    };
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    element.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);
  return ref;
}
