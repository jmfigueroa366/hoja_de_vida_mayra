/**
 * Navegación: menú móvil con botón hamburguesa accesible (`aria-expanded`,
 * `aria-controls`, cierre con Escape o al elegir un enlace) y enlace activo
 * según la sección visible (`aria-current` + clase `is-active`).
 */
export function initNav(): void {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");

  if (btn && menu) {
    const setOpen = (open: boolean): void => {
      menu.classList.toggle("hidden", !open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    btn.addEventListener("click", () => {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  const links = document.querySelectorAll<HTMLAnchorElement>(".nav-link");
  const sections = document.querySelectorAll<HTMLElement>("main section[id]");
  if (links.length === 0 || sections.length === 0) return;

  const setActive = (id: string): void => {
    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  sections.forEach((section) => io.observe(section));
}
