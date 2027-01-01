/**
 * Privacy-first Contact module:
 * - Assembles email client-side only on explicit click or form submit (blocks passive HTML scrapers)
 * - Accessible HR Contact Form with inline validation, pre-filled mailto: draft, Copy Message helper,
 *   and optional Google Form links automatically enabled when CONTACT_CONFIG.googleFormUrl is set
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

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isSafeHttpsUrl(url) {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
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

  // Enable optional Google Form links automatically when a valid HTTPS URL is configured
  const hasGoogleForm = isSafeHttpsUrl(CONTACT_CONFIG.googleFormUrl);
  const googleFormRow = document.getElementById("google-form-row");
  const googleFormLink = document.getElementById("google-form-link");
  const formGoogleBtn = document.getElementById("contact-form-gdrive");
  if (hasGoogleForm) {
    if (googleFormRow && googleFormLink) {
      googleFormLink.href = CONTACT_CONFIG.googleFormUrl;
      googleFormRow.hidden = false;
    }
    if (formGoogleBtn) {
      formGoogleBtn.href = CONTACT_CONFIG.googleFormUrl;
      formGoogleBtn.hidden = false;
    }
  }

  // HR Contact Form (validates inline, opens pre-filled mailto: draft + Copy Message fallback)
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const companyInput = document.getElementById("contact-company");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");
  const errorEl = document.getElementById("contact-form-error");
  const statusEl = document.getElementById("contact-form-status");
  const copyFormBtn = document.getElementById("contact-form-copy");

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

  function formatInquiryText(values) {
    const lines = [
      `Name: ${values.name}`,
      values.company ? `Company: ${values.company}` : null,
      `Reply Email: ${values.email}`,
      `Role / Subject: ${values.subject}`,
      "",
      values.message,
    ].filter((line) => line !== null);
    return lines.join("\n");
  }

  if (form) {
    form.addEventListener("input", () => {
      if (errorEl && !errorEl.hidden) errorEl.hidden = true;
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = readFormValues();
      const validation = validateForm(values);
      if (validation) {
        showFormError(validation.msg, validation.el);
        return;
      }

      if (errorEl) errorEl.hidden = true;
      const recipient = assembleEmail();
      const subject = `[Portfolio Inquiry] ${values.subject}`;
      const body = formatInquiryText(values);
      const mailtoHref = `mai${"lto:"}${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Trigger visitor's default email client without exposing recipient in static HTML
      const tempLink = document.createElement("a");
      tempLink.href = mailtoHref;
      tempLink.style.display = "none";
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);

      if (statusEl) {
        statusEl.textContent = hasGoogleForm
          ? "Email draft prepared in your mail app. No mail app configured? Use Copy Message or submit via Google Form."
          : "Email draft prepared in your mail app. No mail app configured? Click Copy Message and send it directly.";
        statusEl.hidden = false;
      }
      showToast("Email draft opened in your mail app");
    });
  }

  if (copyFormBtn) {
    copyFormBtn.addEventListener("click", async () => {
      const values = readFormValues();
      const validation = validateForm(values);
      if (validation) {
        showFormError(validation.msg, validation.el);
        return;
      }
      if (errorEl) errorEl.hidden = true;
      await copyText(formatInquiryText(values));
      if (statusEl) {
        statusEl.textContent = "Inquiry copied — paste it into any email client or LinkedIn message.";
        statusEl.hidden = false;
      }
      showToast("Inquiry message copied");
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
