/* Hero: fit-to-width headline, entrance, squish hover, mouse parallax */
(function () {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  const title = hero.querySelector("[data-hero-title]");
  const avatar = hero.querySelector("[data-hero-avatar]");
  const lines = Array.from(title.querySelectorAll("[data-fit]"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---- Split letters into spans (for staggered entrance + squish) ---- */
  let i = 0;
  lines.forEach((line) => {
    const text = line.textContent;
    line.textContent = "";
    for (const ch of text) {
      const s = document.createElement("span");
      s.className = "hero__char";
      s.textContent = ch;
      s.style.setProperty("--i", i++);
      line.appendChild(s);
    }
  });

  /* ---- Fit the name to (almost) the full viewport width ---- */
  function fit() {
    title.style.fontSize = "100px";
    const stacked = getComputedStyle(title).flexDirection === "column";
    const target = window.innerWidth * (stacked ? 0.92 : 0.965);
    let width;
    if (stacked) {
      width = Math.max(...lines.map((l) => l.getBoundingClientRect().width));
    } else {
      const r = lines.map((l) => l.getBoundingClientRect());
      const sp = title.querySelector(".hero__space").getBoundingClientRect().width;
      width = r.reduce((a, b) => a + b.width, 0) + sp;
    }
    const size = (100 * target) / width;
    title.style.fontSize = size + "px";
    placeAvatar(size);
  }

  /* ---- Size the avatar so it starts just below the name and never covers it ---- */
  const OVERLAP = 0.26; // in em of the headline; tuned so the hair covers about a third of the W
  function placeAvatar(fontSize) {
    avatar.style.height = "";
    const maxH = avatar.getBoundingClientRect().height;          // CSS max (vh based)
    const heroR = hero.getBoundingClientRect();
    const titleBottom = title.getBoundingClientRect().bottom - heroR.top - (parseFloat(title.style.transform.split(",")[1]) || 0);
    const bottomGap = heroR.bottom - avatar.getBoundingClientRect().bottom; // negative: avatar bleeds off the bottom
    const desktop = window.innerWidth > 1024 && getComputedStyle(title).flexDirection !== "column";
    // desktop: let the hair rise into the name so it covers ~1/3 of the "W"
    const mobile = window.innerWidth <= 640;
    // mobile: the hair just kisses the bottom of "GUNN"
    const gap = desktop ? -fontSize * OVERLAP
              : mobile ? -fontSize * 0.07
              : Math.max(18, fontSize * 0.12) + 14;
    const room = heroR.height - bottomGap - titleBottom - gap;
    avatar.style.height = Math.max(160, Math.min(maxH, room)) + "px";
  }

  fit();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
  let resizeRaf;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(fit);
  });

  /* ---- Entrance ---- */
  const img = hero.querySelector(".hero__avatar-img");
  const start = () =>
    requestAnimationFrame(() => {
      hero.classList.add("is-in");
      setTimeout(() => hero.classList.add("is-ready"), reduceMotion ? 0 : 3000);
    });
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const imgReady = img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; });
  Promise.race([Promise.all([fontsReady, imgReady]), new Promise((r) => setTimeout(r, 1500))]).then(start);

  if (reduceMotion) return;

  /* ---- Squish letters on hover ---- */
  if (finePointer) {
    title.addEventListener("pointerover", (e) => {
      const c = e.target.closest(".hero__char");
      if (!c || !hero.classList.contains("is-ready")) return;
      c.classList.add("is-squish");
      setTimeout(() => c.classList.remove("is-squish"), 180);
    });
  }

  /* ---- Parallax: follows the mouse on desktop, follows taps/drags on touch ---- */
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = null, releaseTimer = null, touchDown = false;

  function aim(e) {
    const r = hero.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));   // -1 .. 1
    ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function recenter() {
    tx = 0; ty = 0;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") aim(e);
    else if (touchDown) aim(e);
  });
  hero.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") recenter(); });

  // touch: tap beside the head and it leans that way, then drifts back to centre
  hero.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    touchDown = true;
    clearTimeout(releaseTimer);
    aim(e);
  });
  const release = (e) => {
    if (e.pointerType === "mouse") return;
    touchDown = false;
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(recenter, 1200);
  };
  hero.addEventListener("pointerup", release);
  hero.addEventListener("pointercancel", release);

  function tick() {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    // headline drifts against the cursor, avatar follows it: depth
    title.style.transform = `translate3d(${(-cx * 14).toFixed(2)}px, ${(-cy * 8).toFixed(2)}px, 0)`;
    avatar.style.transform =
      `translate3d(calc(-50% + ${(cx * 22).toFixed(2)}px), ${(cy * 10).toFixed(2)}px, 0) ` +
      `rotate(${(cx * 1.2).toFixed(3)}deg)`;
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = null;
    }
  }
})();
