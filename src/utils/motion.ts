/** ¿El usuario pidió reducir el movimiento? */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** ¿Mouse/trackpad preciso con hover? (evita efectos de puntero en táctil) */
export function prefersFinePointer(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Ejecuta `callback` como máximo una vez por frame mientras haya scroll o
 * resize. Devuelve una función para desuscribir los listeners.
 */
export function onScrollFrame(callback: () => void): () => void {
  let ticking = false;
  const schedule = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      callback();
    });
  };
  schedule();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
