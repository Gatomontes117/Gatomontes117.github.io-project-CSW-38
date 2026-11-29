// scripts for the home page

// footer year.
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Logo
const logo = document.getElementById("logo");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (logo && !reduceMotion) {
  const MIN_SCALE = 0.85;   // smallest size
  const MAX_SCALE = 1.15;   // largest size
  const PERIOD = 3000;      // milliseconds for one full grow-and-shrink cycle

  function pulse(time) {
    const wave = (Math.sin((time / PERIOD) * 2 * Math.PI) + 1) / 2;
    const scale = MIN_SCALE + wave * (MAX_SCALE - MIN_SCALE);
    logo.style.transform = "scale(" + scale.toFixed(3) + ")";
    requestAnimationFrame(pulse);
  }
  requestAnimationFrame(pulse);
}
