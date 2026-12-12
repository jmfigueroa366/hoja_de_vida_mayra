import { clamp, onScrollFrame, prefersReducedMotion } from "../utils/motion";

/**
 * La línea vertical de la línea de tiempo se dibuja según el avance de
 * scroll sobre la sección y cada punto se ilumina al llegar a su tarjeta.
 * Con movimiento reducido queda dibujada por completo.
 */
export function initTimeline(): void {
  const container = document.querySelector<HTMLElement>(".timeline");
  const fill = document.getElementById("timelineFill");
  if (!container || !fill) return;

  const cards = Array.from(
    container.querySelectorAll<HTMLElement>(".timeline-card"),
  );

  if (prefersReducedMotion()) {
    fill.style.transform = "scaleY(1)";
    cards.forEach((card) => card.classList.add("is-lit"));
    return;
  }

  const update = (): void => {
    const rect = container.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const progress = clamp((viewportH * 0.75 - rect.top) / rect.height, 0, 1);
    fill.style.transform = `scaleY(${progress})`;
    for (const card of cards) {
      if (card.getBoundingClientRect().top < viewportH * 0.7) {
        card.classList.add("is-lit");
      }
    }
  };

  fill.style.transform = "scaleY(0)";
  update();
  onScrollFrame(update);
}
