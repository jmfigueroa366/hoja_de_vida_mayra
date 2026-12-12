import { prefersFinePointer } from "../utils/motion";

/**
 * Halo dorado sobre las tarjetas que sigue al mouse mediante las variables
 * CSS `--x` / `--y` (ver `.card::after` en components.css). Solo escritorio.
 */
export function initSpotlight(): void {
  if (!prefersFinePointer()) return;

  document.querySelectorAll<HTMLElement>(".card").forEach((card) => {
    card.addEventListener("pointermove", (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--y", `${event.clientY - rect.top}px`);
    });
  });
}
