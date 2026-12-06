// Boot for Gull Rock Light: start the engine once the page is ready, and if
// a module fails to load, say so in the dialogue box instead of a blank page.
import { startGullRockLight } from "./engine.js";

function bootGullRockLight() {
  try {
    startGullRockLight();
  } catch (err) {
    const line = document.getElementById("dialogueLine");
    if (line) line.textContent = "The lamp room failed to load (" + err.message + "). Please reload the page.";
    throw err;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootGullRockLight, { once: true });
} else {
  bootGullRockLight();
}
