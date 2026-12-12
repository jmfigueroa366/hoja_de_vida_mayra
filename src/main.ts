import "./styles/main.css";

// Año actual en el pie de página (respaldo estático: 2026 en el HTML).
const yearEl = document.getElementById("y");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
