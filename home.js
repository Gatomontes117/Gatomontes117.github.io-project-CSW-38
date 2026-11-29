// home.js: scripts for the home page

// Keeps the footer year current.
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Logo pulse: smoothly grows and shrinks in a loop.
const logo = document.getElementById("logo");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (logo && !reduceMotion) {
  const MIN_SCALE = 0.85;   // smallest size
  const MAX_SCALE = 1.15;   // largest size
  const PERIOD = 3000;      // milliseconds for one full grow-and-shrink cycle

  function pulse(time) {
    // Sine wave gives a smooth ease in and out (value from 0 to 1)
    const wave = (Math.sin((time / PERIOD) * 2 * Math.PI) + 1) / 2;
    const scale = MIN_SCALE + wave * (MAX_SCALE - MIN_SCALE);
    logo.style.transform = "scale(" + scale.toFixed(3) + ")";
    requestAnimationFrame(pulse);
  }
  requestAnimationFrame(pulse);
}
