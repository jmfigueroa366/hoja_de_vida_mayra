import anime from "animejs";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Movimiento ambiental: flotación suave de la foto y su anillo, y deriva
 * lenta de los blobs de fondo. Se apaga por completo con movimiento reducido.
 */
export function initBackground(): void {
  if (prefersReducedMotion()) return;

  anime({
    targets: "#photo, .ring",
    translateY: [-8, 8],
    direction: "alternate",
    loop: true,
    duration: 3200,
    easing: "easeInOutSine",
    delay: anime.stagger(250),
  });

  document.querySelectorAll<HTMLElement>(".blob").forEach((blob, i) => {
    anime({
      targets: blob,
      translateX: () => anime.random(-60, 60),
      translateY: () => anime.random(-50, 50),
      scale: [1, 1.15],
      direction: "alternate",
      loop: true,
      duration: 5000 + i * 1500,
      easing: "easeInOutQuad",
    });
  });
}
