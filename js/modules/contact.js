/**
 * Privacy-first Contact module:
 * - Assembles email client-side only on explicit click (blocks passive HTML scrapers)
 * - Clipboard copy with graceful fallback
 * - Accessible Privacy Notice modal explaining GDPR posture
 * - Automation-friendly data-testid attributes on revealed contact link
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

  if (revealBtn && emailDisplay && copyEmailBtn) {
    revealBtn.addEventListener("click", () => {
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
      showToast("Email revealed — click to message or copy");
    });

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

  // Privacy notice modal
  const openPrivacy = document.getElementById("open-privacy");
  const privacyModal = document.getElementById("privacy-modal");
  const closePrivacy = document.getElementById("privacy-close");
  const privacyDone = document.getElementById("privacy-done");
  let lastFocused = null;

  function showPrivacyModal() {
    if (!privacyModal) return;
    lastFocused = document.activeElement;
    privacyModal.hidden = false;
    document.body.classList.add("modal-open");
    closePrivacy.focus();
  }

  function hidePrivacyModal() {
    if (!privacyModal || privacyModal.hidden) return;
    privacyModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  if (openPrivacy && privacyModal) {
    openPrivacy.addEventListener("click", showPrivacyModal);
    closePrivacy.addEventListener("click", hidePrivacyModal);
    privacyDone.addEventListener("click", hidePrivacyModal);
    privacyModal.addEventListener("click", (event) => {
      if (event.target === privacyModal) hidePrivacyModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !privacyModal.hidden) hidePrivacyModal();
    });
  }
}
