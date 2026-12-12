/**
 * Modo claro/oscuro: aplica `data-theme` en <html> (las variables CSS de
 * base.css hacen el resto). Respeta la elección guardada en localStorage
 * (con try/catch: puede fallar en modo privado) y, si no hay elección,
 * sigue a `prefers-color-scheme`. El script inline del <head> ya aplicó
 * el mismo criterio antes del primer pintado para evitar parpadeos.
 */
type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function initialTheme(): Theme {
  const fromDataset = document.documentElement.dataset.theme;
  if (fromDataset === "light" || fromDataset === "dark") return fromDataset;
  return storedTheme() ?? systemTheme();
}

export function initTheme(): void {
  const btn = document.getElementById("themeBtn");
  let current: Theme = initialTheme();

  const apply = (theme: Theme, persist: boolean): void => {
    current = theme;
    document.documentElement.dataset.theme = theme;
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "light" ? "Activar modo oscuro" : "Activar modo claro",
      );
      btn.setAttribute("aria-pressed", String(theme === "light"));
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        /* Sin almacenamiento disponible: el tema solo dura esta visita */
      }
    }
  };

  apply(current, false);

  btn?.addEventListener("click", () => {
    apply(current === "light" ? "dark" : "light", true);
  });

  // Si el visitante no eligió manualmente, sigue al sistema en vivo
  const schemeQuery = window.matchMedia("(prefers-color-scheme: light)");
  schemeQuery.addEventListener("change", () => {
    if (storedTheme() === null) apply(systemTheme(), false);
  });
}
