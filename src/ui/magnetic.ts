import { clamp, prefersFinePointer, prefersReducedMotion } from "../utils/motion";

/**
 * Botones con efecto magnético sutil: se desplazan unos píxeles hacia el
 * mouse y vuelven al salir. Solo `.magnetic`, escritorio y sin movimiento
 * reducido. Al salir se limpia el transform para no pelear con el hover.
 */
export function initMagnetic(): void {
  if (!prefersFinePointer() || prefersReducedMotion()) return;

  document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const strength = 0.18;
      const x = clamp(dx * strength, -6, 6);
      const y = clamp(dy * strength, -4, 4);
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}
