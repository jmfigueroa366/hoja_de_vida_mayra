import anime from "animejs";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Contadores animados de las estadísticas (`[data-count]`, desde
 * `[data-from]` si existe). Con movimiento reducido se dejan los valores
 * finales que ya trae el HTML.
 */
export function initCounters(): void {
  if (prefersReducedMotion()) return;

  const nodes = document.querySelectorAll<HTMLElement>("[data-count]");
  if (nodes.length === 0) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        const to = Number(el.dataset.count ?? "0");
        const from = Number(el.dataset.from ?? "0");
        const state = { v: from };
        anime({
          targets: state,
          v: to,
          round: 1,
          duration: 1600,
          easing: "easeOutExpo",
          update: () => {
            el.textContent = String(Math.round(state.v));
          },
        });
      }
    },
    { threshold: 0.4 },
  );

  nodes.forEach((node) => io.observe(node));
}
