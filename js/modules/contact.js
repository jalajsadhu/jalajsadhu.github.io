/**
 * Privacy-first Contact module:
 * - Assembles email client-side only on explicit click (blocks passive HTML scrapers)
 * - Clipboard copy with graceful fallback
 * - Accessible Privacy Notice modal and Profile Photo Lightbox
 * - Returns helper APIs for Quick Jump Command Palette
 */

import { CONTACT_CONFIG } from "../data/profile-data.js";
import { showToast } from "./toast.js";

function assembleEmail() {
  const user = String.fromCharCode(...CONTACT_CONFIG.userCodes);
  const domain = String.fromCharCode(...CONTACT_CONFIG.domainCodes);
  return `${user}${String.fromCharCode(64)}${domain}`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
}

export function initContact() {
  const emailDisplay = document.getElementById("email-display");
  const revealBtn = document.getElementById("reveal-email");
  const copyEmailBtn = document.getElementById("copy-email");
  const copyLinkedinBtn = document.getElementById("copy-linkedin");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let revealed = "";

  function revealEmail() {
    if (!revealBtn || !emailDisplay || !copyEmailBtn) return;
    if (!revealed) {
      revealed = assembleEmail();
      const link = document.createElement("a");
      link.href = `mai${"lto:"}${revealed}?subject=${encodeURIComponent("QA Automation Opportunity / CV Request")}`;
      link.dataset.testid = "contact-email-link";
      link.textContent = revealed;

      emailDisplay.textContent = "";
      emailDisplay.classList.remove("masked");
      emailDisplay.appendChild(link);

      revealBtn.hidden = true;
      copyEmailBtn.hidden = false;
    }
    showToast("Email revealed — click to message or copy");
  }

  if (revealBtn && emailDisplay && copyEmailBtn) {
    revealBtn.addEventListener("click", revealEmail);

    copyEmailBtn.addEventListener("click", async () => {
      if (!revealed) revealed = assembleEmail();
      await copyText(revealed);
      showToast("Email copied to clipboard");
    });
  }

  if (copyLinkedinBtn) {
    copyLinkedinBtn.addEventListener("click", async () => {
      await copyText(CONTACT_CONFIG.linkedinUrl);
      showToast("LinkedIn URL copied to clipboard");
    });
  }

  // Reusable modal helper for Privacy Notice & Photo Lightbox
  function bindSimpleModal({ openEl, backdropEl, closeEl, doneEl }) {
    if (!backdropEl) return { open: () => {} };
    let lastFocused = null;

    function open() {
      lastFocused = document.activeElement;
      backdropEl.hidden = false;
      document.body.classList.add("modal-open");
      if (closeEl) closeEl.focus();
    }

    function close() {
      if (backdropEl.hidden) return;
      backdropEl.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    if (openEl) openEl.addEventListener("click", open);
    if (closeEl) closeEl.addEventListener("click", close);
    if (doneEl) doneEl.addEventListener("click", close);
    backdropEl.addEventListener("click", (event) => {
      if (event.target === backdropEl) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !backdropEl.hidden) close();
    });

    return { open, close };
  }

  const privacyApi = bindSimpleModal({
    openEl: document.getElementById("open-privacy"),
    backdropEl: document.getElementById("privacy-modal"),
    closeEl: document.getElementById("privacy-close"),
    doneEl: document.getElementById("privacy-done"),
  });

  bindSimpleModal({
    openEl: document.getElementById("photo-lightbox-trigger"),
    backdropEl: document.getElementById("photo-modal"),
    closeEl: document.getElementById("photo-close"),
    doneEl: document.getElementById("photo-done"),
  });

  return {
    revealEmail,
    openPrivacy: privacyApi.open,
  };
}
