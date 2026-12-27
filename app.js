(function () {
  "use strict";

  var THEME_KEY = "koop_landing_theme";
  var root = document.documentElement;
  var metaTheme = document.getElementById("meta-theme-color");

  function applyTheme(mode) {
    var dark = mode === "dark";
    root.classList.toggle("dark", dark);
    if (metaTheme) {
      metaTheme.setAttribute("content", dark ? "#111110" : "#faf9f6");
    }
  }

  function initialTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {
      // ignore storage errors
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  applyTheme(initialTheme());

  var toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var next = root.classList.contains("dark") ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {
        // ignore storage errors
      }
    });
  }

  var cfg = window.KOOP_RELEASE || {};

  function setText(id, value) {
    if (!value) return;
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  setText("channel-label", cfg.channelLabel);
  setText("meta-version", cfg.version ? "Version " + cfg.version : "");
  setText("meta-size", cfg.fileSize);
  setText("meta-android", cfg.minAndroid);
  setText("playstore-status", cfg.playStoreStatus);
  setText("step-filename", cfg.fileName);
  setText("notes-title", cfg.version ? "Nouveautés de la version " + cfg.version : "");
  setText("notes-date", cfg.releaseDate ? "Publiée en " + cfg.releaseDate.toLowerCase() : "");

  // Update inline filename references inside FAQ
  if (cfg.fileName) {
    var faqCodes = document.querySelectorAll(".faq-item code.inline-code");
    faqCodes.forEach(function (node) {
      if (node.textContent && node.textContent.indexOf(".apk") !== -1) {
        node.textContent = cfg.fileName;
      }
    });
  }

  // Validate HTTPS download URL
  var rawUrl = typeof cfg.downloadUrl === "string" ? cfg.downloadUrl.trim() : "";
  var isValidUrl = /^https:\/\/[^\s]+$/i.test(rawUrl);
  var dlBtn = document.getElementById("download-btn");
  var dlLabel = document.getElementById("download-btn-label");
  var dlNotice = document.getElementById("download-notice");

  if (dlBtn && dlLabel) {
    if (isValidUrl) {
      dlBtn.setAttribute("href", rawUrl);
      dlBtn.setAttribute("aria-disabled", "false");
      if (cfg.fileName) {
        dlBtn.setAttribute("download", cfg.fileName);
      }
      dlBtn.setAttribute("rel", "noopener noreferrer");
      dlLabel.textContent = "Télécharger l'APK Android";
      if (dlNotice) dlNotice.hidden = true;
    } else {
      dlBtn.setAttribute("href", "#installer");
      dlBtn.setAttribute("aria-disabled", "true");
      dlBtn.addEventListener("click", function (e) {
        e.preventDefault();
        if (dlNotice) {
          dlNotice.hidden = false;
          dlNotice.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
      dlLabel.textContent = "APK bientôt disponible";
      if (dlNotice) dlNotice.hidden = false;
    }
  }

  // Optional SHA-256 verification block
  var sha = typeof cfg.sha256 === "string" ? cfg.sha256.trim() : "";
  var shaBox = document.getElementById("sha256-box");
  var shaVal = document.getElementById("sha256-value");
  var copyBtn = document.getElementById("copy-sha-btn");

  if (sha && shaBox && shaVal) {
    shaVal.textContent = sha;
    shaBox.hidden = false;
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(sha).then(function () {
            copyBtn.textContent = "Copié";
            setTimeout(function () {
              copyBtn.textContent = "Copier";
            }, 2000);
          }).catch(function () {});
        }
      });
    }
  }

  // Release notes list
  var notesList = document.getElementById("release-notes-list");
  if (notesList && Array.isArray(cfg.releaseNotes)) {
    notesList.innerHTML = "";
    cfg.releaseNotes.forEach(function (note) {
      var li = document.createElement("li");
      li.textContent = String(note);
      notesList.appendChild(li);
    });
  }

  // Optional Contact / Beta Feedback section
  var contactSection = document.getElementById("contact-section");
  var whatsappBtn = document.getElementById("whatsapp-btn");
  var emailBtn = document.getElementById("email-btn");
  var hasContact = false;

  var waUrl = typeof cfg.whatsappUrl === "string" ? cfg.whatsappUrl.trim() : "";
  if (/^https:\/\/[^\s]+$/i.test(waUrl) && whatsappBtn) {
    whatsappBtn.setAttribute("href", waUrl);
    whatsappBtn.hidden = false;
    hasContact = true;
  }

  var email = typeof cfg.supportEmail === "string" ? cfg.supportEmail.trim() : "";
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && emailBtn) {
    emailBtn.setAttribute("href", "mailto:" + email + "?subject=" + encodeURIComponent("Retour bêta Koop Android"));
    emailBtn.hidden = false;
    hasContact = true;
  }

  if (hasContact && contactSection) {
    contactSection.hidden = false;
  }
})();
