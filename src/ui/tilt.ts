import { clamp, prefersFinePointer, prefersReducedMotion } from "../utils/motion";

/**
 * Inclinación 3D leve de la foto según el mouse, con suavizado (lerp).
 * Solo en escritorio y sin movimiento reducido. La flotación vive en el
 * elemento hijo (#photo / .ring, ver background.ts), así no se pisan.
 */
export function initTilt(): void {
  if (!prefersFinePointer() || prefersReducedMotion()) return;

  const scene = document.querySelector<HTMLElement>(".tilt-scene");
  const target = document.getElementById("photoTilt");
  if (!scene || !target) return;

  const MAX_DEG = 7;
  let raf = 0;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  const loop = (): void => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    target.style.transform = `rotateX(${currentY}deg) rotateY(${currentX}deg)`;
    if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = 0;
    }
  };
  const kick = (): void => {
    if (!raf) raf = requestAnimationFrame(loop);
  };

  scene.addEventListener("pointermove", (event: PointerEvent) => {
    const rect = scene.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    targetX = clamp(px * 2 * MAX_DEG, -MAX_DEG, MAX_DEG);
    targetY = clamp(-py * 2 * MAX_DEG, -MAX_DEG, MAX_DEG);
    kick();
  });

  scene.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    kick();
  });
}
