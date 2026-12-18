(() => {
  // Theme toggle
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
      try {
        localStorage.setItem("mattazerty_theme", next);
      } catch (_) {}
    });
  }

  // RealEstateManager portrait/landscape Dual-Pane toggle
  const dualToggle = document.querySelector("[data-dual-toggle]");
  const dualFrame = document.querySelector("[data-dual-frame]");
  const dualImg = document.querySelector("[data-dual-img]");
  if (dualToggle && dualFrame && dualImg) {
    let landscape = false;
    dualToggle.addEventListener("click", () => {
      landscape = !landscape;
      dualFrame.classList.toggle("landscape", landscape);
      dualImg.src = landscape ? "images/RE_horiz_upright.gif" : "images/RE_vert.gif";
      dualImg.alt = landscape
        ? "RealEstateManager landscape dual-pane layout demo"
        : "RealEstateManager portrait phone layout demo";
      dualToggle.textContent = landscape ? "Switch to Portrait" : "Try Landscape Dual-Pane";
      dualToggle.setAttribute("aria-pressed", String(landscape));
    });
  }

  // Native <dialog> lightbox for hardware gallery
  const dialog = document.getElementById("gallery-lightbox");
  const triggers = Array.from(document.querySelectorAll("[data-gallery-item]"));
  if (dialog && triggers.length > 0 && typeof dialog.showModal === "function") {
    const lbImg = dialog.querySelector("[data-lb-img]");
    const lbTitle = dialog.querySelector("[data-lb-title]");
    const lbDesc = dialog.querySelector("[data-lb-desc]");
    const prevBtn = dialog.querySelector("[data-lb-prev]");
    const nextBtn = dialog.querySelector("[data-lb-next]");
    const closeBtn = dialog.querySelector("[data-lb-close]");
    let currentIndex = 0;

    const showItem = (index) => {
      currentIndex = (index + triggers.length) % triggers.length;
      const el = triggers[currentIndex];
      const href = el.getAttribute("href") || "";
      const title = el.getAttribute("data-title") || "";
      const desc = el.getAttribute("data-desc") || "";
      lbImg.src = href;
      lbImg.alt = title;
      lbTitle.textContent = title;
      lbDesc.textContent = desc;
    };

    triggers.forEach((el, idx) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showItem(idx);
        dialog.showModal();
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => showItem(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showItem(currentIndex + 1));
    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") showItem(currentIndex - 1);
      if (e.key === "ArrowRight") showItem(currentIndex + 1);
    });
  }
})();
