import { EMAIL, PHONE_E164 } from "../data/contact";
import { prefersFinePointer } from "../utils/motion";
import { showToast } from "./toast";

/** Copia al portapapeles con alternativa (textarea + execCommand) si falla. */
async function copyText(text: string, okMessage: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMessage);
    return;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMessage);
    } catch {
      showToast("No se pudo copiar");
    }
    ta.remove();
  }
}

/**
 * Contacto accionable:
 * - Botones pequeños «Copiar número» / «Copiar correo» con aviso (toast).
 * - En computador (puntero fino con hover) el enlace «Llamar ahora» no puede
 *   marcar: se convierte en «Copiar número» y copia el número sin mostrarlo.
 *   En celular el tel: funciona directo.
 */
export function initContact(): void {
  document
    .querySelectorAll<HTMLButtonElement>("[data-copy]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.copy === "email") {
          void copyText(EMAIL, "Correo copiado");
        } else {
          void copyText(PHONE_E164, "Número copiado");
        }
      });
    });

  if (!prefersFinePointer()) return;

  document
    .querySelectorAll<HTMLAnchorElement>("[data-call]")
    .forEach((link) => {
      const label = link.querySelector<HTMLElement>(".call-label");
      if (label) label.textContent = "Copiar número";
      link.addEventListener("click", (event: MouseEvent) => {
        event.preventDefault();
        void copyText(PHONE_E164, "Número copiado");
      });
    });
}
