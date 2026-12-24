import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const EASE_LUXURY = [0.22, 1, 0.36, 1];

export const DURATION = {
  fast: 0.22,
  medium: 0.45,
  slow: 0.75,
};

export const FRAMER_VIEWPORT = {
  once: true,
  amount: 0.2,
};

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.medium, delay, ease: EASE_LUXURY },
  }),
};

/**
 * Reusable GSAP ScrollTrigger reveal helper for section blocks.
 */
export function animateRevealOnScroll(container, selector, options = {}) {
  const { y = 24, stagger = 0.08, duration = 0.65, start = "top 84%" } = options;
  return gsap.from(selector, {
    scrollTrigger: {
      trigger: container,
      start,
      once: true,
    },
    y,
    opacity: 0,
    duration,
    stagger,
    ease: "power3.out",
    clearProps: "transform",
  });
}
