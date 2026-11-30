(() => {
  const config = window.ELOAI_CONFIG || {};
  const version = config.version || "1.0.6";
  document.querySelectorAll("[data-version]").forEach(el => el.textContent = `Version ${version}`);
  document.querySelectorAll("[data-version-short]").forEach(el => el.textContent = version);
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const button = document.getElementById("download-button");
  const message = document.getElementById("download-message");
  if (button && config.downloadUrl && /^https:\/\//i.test(config.downloadUrl)) {
    button.href = config.downloadUrl;
    button.classList.remove("is-disabled");
    button.removeAttribute("aria-disabled");
    button.setAttribute("download", config.fileName || "eloAI-Setup.exe");
    if (message) message.textContent = `${config.fileName || "eloAI installer"} · ${config.fileSize || "Windows installer"}. Only download the installer from this official page.`;
  } else if (button) {
    button.addEventListener("click", event => {
      event.preventDefault();
      if (message) message.textContent = "The download link has not been connected yet. See SETUP.md to publish the installer and activate this button.";
    });
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll("[data-contact]").forEach(el => {
    if (config.supportEmail && config.supportEmail.includes("@")) {
      el.href = `mailto:${config.supportEmail}`;
      el.textContent = config.supportEmail;
    } else {
      el.textContent = "Support contact to be published";
      el.removeAttribute("href");
    }
  });
})();
