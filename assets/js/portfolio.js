(() => {
  // Light Paper / Dark Ink toggle
  const root = document.documentElement;
  const themeBtn = document.querySelector("[data-theme-toggle]");

  const applyTheme = (theme) => {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  };

  if (themeBtn) {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("mattazerty_theme", next); } catch (_) {}
    });
  }

  // Noteelus framed window preview switcher
  const previewTabs = Array.from(document.querySelectorAll("[data-preview-tab]"));
  const previewImg = document.querySelector("[data-preview-img]");
  const previewTitle = document.querySelector("[data-preview-title]");
  if (previewTabs.length && previewImg) {
    previewTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        previewTabs.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        previewImg.src = btn.dataset.src || "";
        previewImg.alt = btn.dataset.alt || "";
        if (previewTitle) previewTitle.textContent = btn.dataset.label || "Noteelus";
      });
    });
  }

  // Copy Homebrew command
  const copyBtn = document.querySelector("[data-copy-cmd]");
  if (copyBtn) {
    const label = copyBtn.querySelector(".copy-label");
    copyBtn.addEventListener("click", async () => {
      const cmd = copyBtn.dataset.copyCmd || "";
      try {
        await navigator.clipboard.writeText(cmd);
        if (label) {
          label.textContent = "Copied";
          setTimeout(() => { label.textContent = "Copy"; }, 1800);
        }
      } catch (_) {}
    });
  }

  // Tabbed Android Demos showcase
  const demoTabs = Array.from(document.querySelectorAll("[data-demo-tab]"));
  const demoPanels = Array.from(document.querySelectorAll("[data-demo-panel]"));
  if (demoTabs.length && demoPanels.length) {
    demoTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.demoTab;
        demoTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        demoPanels.forEach((p) => {
          p.hidden = p.dataset.demoPanel !== target;
        });
      });
    });
  }

  // RealEstateManager upright landscape Dual-Pane toggle
  const dualToggle = document.querySelector("[data-dual-toggle]");
  const dualFrame = document.querySelector("[data-dual-frame]");
  const dualImg = document.querySelector("[data-dual-img]");
  if (dualToggle && dualFrame && dualImg) {
    let landscape = false;
    dualToggle.addEventListener("click", () => {
      landscape = !landscape;
      dualFrame.classList.toggle("is-landscape", landscape);
      dualImg.src = landscape ? "images/RE_horiz_upright.gif" : "images/RE_vert.gif";
      dualImg.alt = landscape
        ? "RealEstateManager upright landscape dual-pane layout demo"
        : "RealEstateManager portrait layout demo";
      dualToggle.textContent = landscape ? "Portrait view" : "Landscape Dual-Pane";
      dualToggle.setAttribute("aria-pressed", String(landscape));
    });
  }

  // Native <dialog> lightbox for hardware gallery
  const dialog = document.getElementById("gallery-lightbox");
  const triggers = Array.from(document.querySelectorAll("[data-gallery-item]"));
  if (dialog && triggers.length && typeof dialog.showModal === "function") {
    const lbImg = dialog.querySelector("[data-lb-img]");
    const lbTitle = dialog.querySelector("[data-lb-title]");
    const lbDesc = dialog.querySelector("[data-lb-desc]");
    const prevBtn = dialog.querySelector("[data-lb-prev]");
    const nextBtn = dialog.querySelector("[data-lb-next]");
    const closeBtn = dialog.querySelector("[data-lb-close]");
    let idx = 0;

    const show = (n) => {
      idx = (n + triggers.length) % triggers.length;
      const el = triggers[idx];
      lbImg.src = el.dataset.full || "";
      lbImg.alt = el.dataset.title || "";
      lbTitle.textContent = el.dataset.title || "";
      lbDesc.textContent = el.dataset.desc || "";
    };

    triggers.forEach((el, i) => {
      el.addEventListener("click", () => {
        show(i);
        dialog.showModal();
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => show(idx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => show(idx + 1));
    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }
})();
