let toastEl: HTMLElement | null = null;
let hideTimer = 0;

/** Muestra un aviso breve reutilizando el único <div role="status">. */
export function showToast(message: string): void {
  if (!toastEl) {
    toastEl = document.getElementById("toast");
  }
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    toastEl?.classList.remove("is-visible");
  }, 2600);
}
