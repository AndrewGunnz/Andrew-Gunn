/* About: word-by-word lead highlight (the one authored moment) + strike-through on the "No..." lines */
(function () {
  const about = document.querySelector(".about");
  if (!about) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Strike through the "No..." lines once they are in view ---- */
  const strikes = about.querySelectorAll("[data-strike]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    strikes.forEach((el) => el.classList.add("is-struck"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-struck");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -20% 0px", threshold: 0.6 });
    strikes.forEach((el) => io.observe(el));
  }

  /* ---- Lead sentence: words light up as you scroll through it ---- */
  const lead = about.querySelector("[data-words]");
  if (!lead) return;
  const words = lead.textContent.trim().split(/\s+/);
  lead.setAttribute("aria-label", lead.textContent.trim());
  lead.innerHTML = words.map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(" ");
  const spans = Array.from(lead.querySelectorAll(".w"));
  if (reduceMotion) return;

  let ticking = false;
  function update() {
    ticking = false;
    const r = lead.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 when the lead's top hits 85% of the viewport, 1 when its bottom reaches 45%
    const start = vh * 0.85, end = vh * 0.45;
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
    const lit = p * spans.length;
    spans.forEach((s, i) => {
      const o = Math.min(1, Math.max(0, lit - i));
      s.style.setProperty("--o", (0.18 + o * 0.82).toFixed(3));
    });
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
