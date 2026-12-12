import "./styles/main.css";
import { initBackground } from "./animations/background";
import { initCounters } from "./animations/counters";
import { initHero } from "./animations/hero";
import { initProgress } from "./animations/progress";
import { initReveal } from "./animations/reveal";
import { initTimeline } from "./animations/timeline";
import { initMagnetic } from "./ui/magnetic";
import { initNav } from "./ui/nav";
import { initSpotlight } from "./ui/spotlight";
import { initTilt } from "./ui/tilt";
import { initActionBar } from "./ui/actionbar";
import { initTheme } from "./ui/theme";
import { initContact } from "./ui/contact";
import { initVCard } from "./ui/vcard";

// Año actual en el pie de página (respaldo estático: 2026 en el HTML).
const yearEl = document.getElementById("y");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Botón «Guardar como PDF» (usa print.css).
document.getElementById("btnPrint")?.addEventListener("click", () => {
  window.print();
});

initTheme();
initHero();
initBackground();
initReveal();
initCounters();
initTimeline();
initProgress();
initNav();
initSpotlight();
initTilt();
initMagnetic();
initContact();
initVCard();
initActionBar();
