/**
 * Privacy-first Contact module:
 * - Assembles email client-side only on explicit click (blocks passive HTML scrapers)
 * - Direct HR Contact Form submission to Google Forms via fetch (no new tab, no page reload)
 * - Clipboard copy with graceful fallback for Show Email & LinkedIn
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

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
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

  // HR Contact Form — submits directly to Google Forms without opening a new tab
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const companyInput = document.getElementById("contact-company");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");
  const submitBtn = document.getElementById("contact-form-submit");
  const errorEl = document.getElementById("contact-form-error");
  const statusEl = document.getElementById("contact-form-status");

  function readFormValues() {
    return {
      name: nameInput ? nameInput.value.trim() : "",
      company: companyInput ? companyInput.value.trim() : "",
      email: emailInput ? emailInput.value.trim() : "",
      subject: subjectInput ? subjectInput.value.trim() : "",
      message: messageInput ? messageInput.value.trim() : "",
    };
  }

  function showFormError(msg, focusEl) {
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }
    if (statusEl) statusEl.hidden = true;
    if (focusEl && typeof focusEl.focus === "function") focusEl.focus();
  }

  function validateForm(values) {
    if (!values.name) return { msg: "Please enter your name.", el: nameInput };
    if (!values.email || !isValidEmail(values.email)) {
      return { msg: "Please enter a valid work email address.", el: emailInput };
    }
    if (!values.subject) return { msg: "Please enter a role or subject.", el: subjectInput };
    if (!values.message) return { msg: "Please include a short message.", el: messageInput };
    return null;
  }

  if (form) {
    let submitting = false;

    form.addEventListener("input", () => {
      if (errorEl && !errorEl.hidden) errorEl.hidden = true;
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submitting) return;

      const values = readFormValues();
      const validation = validateForm(values);
      if (validation) {
        showFormError(validation.msg, validation.el);
        return;
      }

      const gf = CONTACT_CONFIG.googleForm;
      if (!gf || !gf.responseUrl || !gf.fields) {
        showFormError("Form endpoint is not configured. Please use Show Email or LinkedIn.");
        return;
      }

      const params = new URLSearchParams();
      params.append(gf.fields.name, values.name);
      params.append(gf.fields.company, values.company);
      params.append(gf.fields.email, values.email);
      params.append(gf.fields.subject, values.subject);
      params.append(gf.fields.message, values.message);

      submitting = true;
      if (errorEl) errorEl.hidden = true;
      if (statusEl) statusEl.hidden = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        // Google Forms accepts urlencoded POSTs and responds without CORS headers (opaque response).
        await fetch(gf.responseUrl, {
          method: "POST",
          mode: "no-cors",
          body: params,
        });

        form.reset();
        if (statusEl) {
          statusEl.textContent = "Thank you! Your inquiry has been sent. I will get back to you shortly.";
          statusEl.hidden = false;
        }
        showToast("Inquiry submitted successfully");
      } catch {
        showFormError(
          "Could not submit right now (check your connection or network blocker). Please use Show Email or LinkedIn."
        );
      } finally {
        submitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Inquiry";
        }
      }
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
