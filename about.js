// about.js: scripts for the about page

// Keeps the footer year current.
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Typewriter title: "Games Are Art." stays still, the rest types in and out
// in a loop while its color fades through the rainbow.
const typedEl = document.getElementById("typed");
const restEl = document.getElementById("rest");
const cursorEl = document.getElementById("cursor");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typedEl && restEl && cursorEl && !reduceMotion) {
  const fullText = typedEl.textContent;
  const TYPE_DELAY = 90;      // ms per letter when typing
  const DELETE_DELAY = 45;    // ms per letter when deleting
  const HOLD_FULL = 2000;     // pause once fully typed
  const HOLD_EMPTY = 600;     // pause once fully erased
  let count = 0;
  let typing = true;

  // The untyped part stays in the page (hidden) so the layout never jumps.
  function render() {
    typedEl.textContent = fullText.slice(0, count);
    restEl.textContent = fullText.slice(count);
  }

  function step() {
    render();
    let delay;
    if (typing) {
      if (count < fullText.length) { count++; delay = TYPE_DELAY; }
      else { typing = false; delay = HOLD_FULL; }
    } else {
      if (count > 0) { count--; delay = DELETE_DELAY; }
      else { typing = true; delay = HOLD_EMPTY; }
    }
    setTimeout(step, delay);
  }

  // Rainbow: the hue slowly rotates through every color, so the color fades smoothly.
  const RAINBOW_PERIOD = 6000;   // ms for one full trip around the color wheel
  function rainbow(time) {
    const hue = (time / RAINBOW_PERIOD * 360) % 360;
    const color = "hsl(" + hue.toFixed(0) + ", 100%, 60%)";
    typedEl.style.color = color;
    cursorEl.style.color = color;
    requestAnimationFrame(rainbow);
  }

  count = 0;
  step();
  requestAnimationFrame(rainbow);
}
