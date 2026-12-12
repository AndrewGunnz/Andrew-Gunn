/* About: workstation scene reveal (the one authored moment) + strike-through on the "No..." lines */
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

  /* ---- Workstation scene: reveal image + statement once, when a quarter is in view ---- */
  const scene = about.querySelector("[data-scene]");
  if (scene && "IntersectionObserver" in window) {
    const r = scene.getBoundingClientRect();
    // arm only if it starts below the fold, so nothing already on screen blinks out
    if (r.top > window.innerHeight * 0.9) {
      scene.classList.add("is-armed");
      const so = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          scene.classList.add("is-visible");
          so.disconnect();
        }
      }, { threshold: 0.25 });
      so.observe(scene);
    }
  }
})();
