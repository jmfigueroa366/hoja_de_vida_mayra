import { EMAIL, NAME, PHONE_E164, TITLE } from "../data/contact";
import { showToast } from "./toast";

/** Botón «Guardar contacto»: descarga una tarjeta .vcf generada en el navegador. */
export function initVCard(): void {
  const btn = document.getElementById("btnCard");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${NAME}`,
      `TITLE:${TITLE}`,
      `TEL;TYPE=CELL:${PHONE_E164}`,
      `EMAIL:${EMAIL}`,
      "END:VCARD",
      "",
    ].join("\r\n");
    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "maira-portela.vcf";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast("Contacto guardado");
  });
}
