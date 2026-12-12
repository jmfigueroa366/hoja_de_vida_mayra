import { onScrollFrame, prefersReducedMotion } from "../utils/motion";

/**
 * Barra de progreso de lectura (arriba) y botón discreto «volver arriba».
 * Con movimiento reducido se oculta la barra decorativa; el botón sigue.
 */
export function initProgress(): void {
  const bar = document.getElementById("bar");
  const toTop = document.getElementById("toTop");
  const reduced = prefersReducedMotion();

  if (bar && reduced) {
    bar.style.display = "none";
  }

  const update = (): void => {
    const doc = document.documentElement;
    if (bar && !reduced) {
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? doc.scrollTop / max : 0;
      bar.style.transform = `scaleX(${ratio})`;
    }
    toTop?.classList.toggle("is-visible", doc.scrollTop > 600);
  };

  update();
  onScrollFrame(update);

  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
}
