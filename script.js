/**
 * Andreas Weber – Energiemanagement & Automatisierungstechnik
 * Minimales Vanilla-JS (keine externen Bibliotheken, keine Cookies, kein Tracking)
 */
(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMobile = document.getElementById("nav-mobile");

  if (navToggle && navMobile) {
    const closeMenu = () => {
      navMobile.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Menü öffnen");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navMobile.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
    });

    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMobile.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // 2. Service-Karten: Betreff für den „E-Mail schreiben“-Button vorbelegen
  const emailCta = document.getElementById("contact-mailto-btn");
  const topicNote = document.getElementById("contact-topic-note");
  const emailAddress = "weber.energietechnik@posteo.de";

  document.querySelectorAll("[data-select-topic]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const topic = trigger.getAttribute("data-select-topic");
      if (emailCta && topic) {
        const subject = encodeURIComponent(`Anfrage: ${topic}`);
        const body = encodeURIComponent(
          "Hallo Herr Weber,\n\n" +
            "1. Kurze Beschreibung / Geräte:\n\n" +
            "2. Ort oder Remote:\n\n" +
            "3. Grobzeitraum:\n\n" +
            "Viele Grüße\n"
        );
        emailCta.setAttribute("href", `mailto:${emailAddress}?subject=${subject}&body=${body}`);
      }
      if (topicNote && topic) {
        topicNote.textContent = `Ausgewähltes Thema für den E-Mail-Betreff: ${topic}`;
        topicNote.classList.add("is-visible");
      }
    });
  });

  // 3. Ein-Klick-Kopierfunktion für die E-Mail-Adresse
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-email-status");

  if (copyBtn && copyStatus) {
    let resetTimer = null;

    const showCopiedFeedback = () => {
      copyStatus.textContent = "E-Mail-Adresse wurde in die Zwischenablage kopiert.";
      copyStatus.classList.add("is-visible");
      copyBtn.setAttribute("data-copied", "true");
      const labelSpan = copyBtn.querySelector("[data-copy-label]");
      if (labelSpan) labelSpan.textContent = "Kopiert";

      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.removeAttribute("data-copied");
        if (labelSpan) labelSpan.textContent = "E-Mail kopieren";
      }, 2500);
    };

    const fallbackCopy = (text) => {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.left = "-9999px";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        showCopiedFeedback();
      } catch (_err) {
        copyStatus.textContent = `Bitte kopieren Sie die Adresse manuell: ${text}`;
        copyStatus.classList.add("is-visible");
      }
      document.body.removeChild(helper);
    };

    copyBtn.addEventListener("click", () => {
      const targetEmail = copyBtn.getAttribute("data-copy-email") || emailAddress;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(targetEmail).then(showCopiedFeedback).catch(() => {
          fallbackCopy(targetEmail);
        });
      } else {
        fallbackCopy(targetEmail);
      }
    });
  }
})();
