import anime from "animejs";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Aparición suave de los elementos `.rv` dentro de <main> al entrar en
 * pantalla, con retraso escalonado entre hermanos (chips, tarjetas…).
 * También dibuja la línea de los títulos `.h2` con la clase `is-revealed`.
 * Sin movimiento reducido el contenido queda visible sin tocar estilos.
 */
export function initReveal(): void {
  if (prefersReducedMotion()) return;
  document.documentElement.classList.add("anim-ready");

  const elements = document.querySelectorAll<HTMLElement>("main .rv");
  if (elements.length === 0) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);

        let index = 0;
        const parent = el.parentElement;
        if (parent) {
          parent.querySelectorAll(":scope > .rv").forEach((sibling, i) => {
            if (sibling === el) index = i;
          });
        }
        const delay = Math.min(index * 70, 420);

        el.classList.add("is-revealed");
        anime({
          targets: el,
          opacity: [0, 1],
          translateY: [36, 0],
          duration: 900,
          delay,
          easing: "easeOutExpo",
          complete: () => {
            el.style.opacity = "";
            el.style.transform = "";
          },
        });
      }
    },
    { threshold: 0.15 },
  );

  elements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(36px)";
    io.observe(el);
  });
}
