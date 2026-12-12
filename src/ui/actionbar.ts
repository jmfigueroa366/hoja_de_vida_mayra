import { onScrollFrame } from "../utils/motion";

/**
 * Barra fija inferior de acciones rápidas (solo celular, clase md:hidden):
 * aparece cuando se pasa el hero. El botón «volver arriba» se eleva en móvil
 * (bottom-24) para no chocar con ella.
 */
export function initActionBar(): void {
  const bar = document.getElementById("actionBar");
  if (!bar) return;

  const hero = document.getElementById("top");
  const update = (): void => {
    const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 600;
    bar.classList.toggle("is-visible", window.scrollY > heroBottom - 80);
  };

  update();
  onScrollFrame(update);
}
