/**
 * Toast notification helper with accessible aria-live status updates.
 */

let hideTimer = null;

export function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("show");

  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    el.classList.remove("show");
  }, 2400);
}
