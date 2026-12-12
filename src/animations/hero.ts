import anime from "animejs";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Nombre letra por letra y aparición inicial de los elementos del hero.
 * Solo actúa si se acepta movimiento; sin JS el contenido se ve igual
 * porque el HTML ya trae el texto completo.
 */
export function initHero(): void {
  if (prefersReducedMotion()) return;

  const nameEl = document.getElementById("name");
  if (nameEl) {
    const text = nameEl.textContent ?? "";
    nameEl.textContent = "";
    const words = text.split(" ");
    words.forEach((word, wordIndex, wordArray) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "word";
      wordSpan.setAttribute("aria-hidden", "true");
      for (const ch of word) {
        const charSpan = document.createElement("span");
        charSpan.className = "ch";
        charSpan.style.opacity = "0";
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
      }
      nameEl.appendChild(wordSpan);
      if (wordIndex < wordArray.length - 1) {
        nameEl.appendChild(document.createTextNode(" "));
      }
    });
    anime({
      targets: "#name .ch",
      opacity: [0, 1],
      translateY: [40, 0],
      rotateZ: [6, 0],
      delay: anime.stagger(32, { start: 150 }),
      duration: 900,
      easing: "easeOutExpo",
    });
  }

  const heroItems = document.querySelectorAll<HTMLElement>("header .rv");
  heroItems.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
  });
  anime({
    targets: "header .rv",
    opacity: [0, 1],
    translateY: [24, 0],
    delay: anime.stagger(140, { start: 700 }),
    duration: 900,
    easing: "easeOutExpo",
    complete: () => {
      heroItems.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
      });
    },
  });
}
