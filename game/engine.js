// Interaction engine for Gull Rock Light: rendering, hotspot activation,
// inventory use, walking, keyboard play, scene changes and screenshot staging.
// Dialogue text lives in dialogue.js; world data lives in state.js. Keyboard
// focus is kept on the same hotspot across re-renders so Tab play never loses
// its place.

import { SCENES, SCENE_INTROS, HOTSPOTS, ITEMS, freshGameState, progressCount } from "./state.js";
import { tomLine, inspectLine, useLine, openingLine } from "./dialogue.js";
import { sceneArtSvg, elinFigureSvg, itemIconSvg } from "./paint.js";

const STAGED = {
  start: {},
  collect: { hasKey: true, readNote: true, metTom: true },
  use: { hasKey: true, readNote: true, metTom: true, lanternLit: true, gateOpen: true, hasOil: true, lampFilled: true },
  end: { hasKey: true, readNote: true, metTom: true, lanternLit: true, gateOpen: true, hasOil: true, lampFilled: true, lampLit: true, won: true },
};
const STAGE_LINES = {
  start: openingLine(),
  collect: "Elin: A drawer full of old charts… and a copper key! Taken. The note says it opens the cliff gate.",
  use: "Elin: I pour the oil in, slow and steady. The great lamp is full — now it only needs my lantern's flame.",
  end: "Flame meets wick — the great lamp roars awake! Gull Rock shines again.",
};
const STAGE_SCENES = { start: "cottage", collect: "cottage", use: "lantern", end: "lantern" };

export function startGullRockLight() {
  const state = freshGameState();
  const els = grabElements();
  applyStagedState(state, els);
  renderAll(state, els);
  wireControls(state, els);
  return state;
}

function grabElements() {
  return {
    sceneArt: document.getElementById("sceneArt"),
    hotspotLayer: document.getElementById("hotspotLayer"),
    elin: document.getElementById("elinFigure"),
    speaker: document.getElementById("speakerName"),
    line: document.getElementById("dialogueLine"),
    progressLabel: document.getElementById("progressLabel"),
    stepList: document.getElementById("stepList"),
    slots: document.getElementById("inventorySlots"),
    chip: document.getElementById("selectedChip"),
    tabs: [...document.querySelectorAll(".scene-tab")],
    restart: document.getElementById("restartButton"),
    overlay: document.getElementById("winOverlay"),
    winStats: document.getElementById("winStats"),
    playAgain: document.getElementById("playAgainButton"),
  };
}

function applyStagedState(state, els) {
  const shot = new URLSearchParams(location.search).get("shot");
  if (!shot || !(shot in STAGED)) return;
  Object.assign(state.flags, STAGED[shot]);
  state.scene = STAGE_SCENES[shot];
  state.line = STAGE_LINES[shot];
  state.speaker = "Elin";
  if (state.flags.hasKey && !state.inventory.includes("key")) state.inventory.push("key");
  if (state.flags.hasOil && !state.inventory.includes("oil")) state.inventory.push("oil");
  if (shot === "use") state.selectedItem = "lantern";
  state.elinX = shot === "use" || shot === "end" ? 50 : 30;
}

function renderAll(state, els) {
  const focusedHotspot = document.activeElement?.dataset?.hotspot || null;
  els.sceneArt.innerHTML = sceneArtSvg(state.scene, state.flags);
  els.elin.innerHTML = elinFigureSvg(state.flags.lanternLit);
  els.elin.style.left = `calc(${state.elinX}% - 43px)`;
  renderHotspots(state, els);
  renderInventory(state, els);
  renderProgress(state, els);
  renderDialogue(state, els);
  renderTabs(state, els);
  els.overlay.hidden = !state.flags.won;
  if (state.flags.won) {
    const seconds = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    els.winStats.textContent = `Solved in ${state.clicks} clicks and ${seconds} seconds.`;
  }
  if (focusedHotspot) {
    const again = els.hotspotLayer.querySelector(`[data-hotspot="${focusedHotspot}"]`);
    if (again) again.focus({ preventScroll: true });
  }
}

function renderDialogue(state, els) {
  els.speaker.textContent = state.speaker;
  els.line.textContent = state.line;
}

function renderProgress(state, els) {
  const done = progressCount(state.flags);
  els.progressLabel.textContent = `Lamp lit: ${done} of 4 steps`;
  for (const li of els.stepList.querySelectorAll("li")) {
    const key = li.dataset.step;
    li.classList.toggle("done", key === "key" ? state.flags.hasKey : key === "flame" ? state.flags.lanternLit : key === "gate" ? state.flags.gateOpen : state.flags.lampLit);
  }
}

function renderTabs(state, els) {
  for (const tab of els.tabs) {
    const scene = tab.dataset.scene;
    tab.setAttribute("aria-current", String(scene === state.scene));
    tab.disabled = scene === "lantern" && !state.flags.gateOpen && state.scene !== "lantern";
    tab.title = scene === "lantern" && !state.flags.gateOpen ? "Locked — open the cliff gate first" : "";
  }
}

function renderHotspots(state, els) {
  els.hotspotLayer.innerHTML = "";
  for (const spot of HOTSPOTS.filter((h) => h.scene === state.scene)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hotspot";
    button.dataset.hotspot = spot.id;
    button.style.left = `${spot.x}%`;
    button.style.top = `${spot.y}%`;
    button.setAttribute("aria-label", `${spot.label}. Press Enter to use.`);
    const itemName = state.selectedItem ? ITEMS[state.selectedItem].name : "";
    button.innerHTML = `<span class="marker"></span><br><span class="hotspot-label">${spot.label}</span><br><span class="use-hint">Use ${itemName} here</span>`;
    if (state.selectedItem) button.classList.add("armed");
    button.addEventListener("click", () => activateHotspot(state, els, spot));
    button.addEventListener("mouseenter", () => previewUse(state, els, spot));
    button.addEventListener("focus", () => previewUse(state, els, spot));
    els.hotspotLayer.appendChild(button);
  }
}

function previewUse(state, els, spot) {
  if (!state.selectedItem) return;
  els.line.textContent = `Use ${ITEMS[state.selectedItem].name} on ${spot.label}? Click to try it — or press Esc to put it away.`;
}

function renderInventory(state, els) {
  els.slots.innerHTML = "";
  for (const id of state.inventory) {
    const item = ITEMS[id];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "inventory-slot";
    button.dataset.item = id;
    button.setAttribute("aria-pressed", String(state.selectedItem === id));
    button.setAttribute("aria-label", `${item.name}. Click to select it, then click a hotspot to use it.`);
    button.innerHTML = `${itemIconSvg(item.icon)}<span>${item.name}</span>`;
    button.addEventListener("click", () => selectInventoryItem(state, els, id));
    els.slots.appendChild(button);
  }
  els.chip.textContent = state.selectedItem
    ? `Holding: ${ITEMS[state.selectedItem].name} — click a hotspot to use it, or Esc to put it away.`
    : "Nothing selected — click an item, then a hotspot.";
}

function selectInventoryItem(state, els, id) {
  state.selectedItem = state.selectedItem === id ? null : id;
  if (state.selectedItem) {
    state.speaker = "Elin";
    state.line = `Holding the ${ITEMS[id].name}. Now click a hotspot to use it.`;
  }
  renderAll(state, els);
}

function walkElinTo(state, els, spot) {
  state.elinX = spot.x;
  els.elin.classList.add("walking");
  els.elin.style.left = `calc(${spot.x}% - 43px)`;
  window.setTimeout(() => els.elin.classList.remove("walking"), 580);
}

function activateHotspot(state, els, spot) {
  if (state.flags.won) return;
  state.clicks++;
  walkElinTo(state, els, spot);
  const used = state.selectedItem;
  state.selectedItem = null;
  if (used) {
    state.speaker = "Elin";
    state.line = useLine(used, spot.id, state.flags);
    applyUseEffects(state, used, spot.id);
  } else if (spot.id === "tom") {
    state.flags.metTom = true;
    state.speaker = "Old Tom";
    state.line = tomLine(state.flags);
  } else {
    state.speaker = "Elin";
    state.line = inspectLine(spot.id, state.flags);
    applyInspectEffects(state, spot.id);
  }
  if (state.flags.lampFilled && state.flags.lanternLit && spot.id === "lamp" && used === "lantern") {
    state.flags.lampLit = true;
    state.flags.won = true;
    state.speaker = "Elin";
    state.line = "Flame meets wick — the great lamp roars awake! Gull Rock shines again.";
  }
  renderAll(state, els);
}

function applyUseEffects(state, itemId, hotspotId) {
  if (hotspotId === "fireplace" && itemId === "lantern") state.flags.lanternLit = true;
  if (hotspotId === "gate" && itemId === "key") state.flags.gateOpen = true;
  if (hotspotId === "lamp" && itemId === "oil") state.flags.lampFilled = true;
}

function applyInspectEffects(state, hotspotId) {
  if (hotspotId === "desk" && !state.flags.hasKey) {
    state.flags.hasKey = true;
    state.flags.readNote = true;
    state.inventory.push("key");
  }
  if (hotspotId === "shed" && !state.flags.hasOil) {
    state.flags.hasOil = true;
    state.inventory.push("oil");
  }
  if (hotspotId === "cat") state.flags.pettedCat = true;
}

function changeScene(state, els, scene) {
  if (scene === "lantern" && !state.flags.gateOpen && state.scene !== "lantern") {
    state.speaker = "Elin";
    state.line = "The lantern room is past the cliff gate, and the gate is locked. The copper key is in Tom's desk.";
    renderAll(state, els);
    return;
  }
  state.scene = scene;
  state.selectedItem = null;
  state.elinX = 46;
  state.speaker = "Elin";
  state.line = SCENE_INTROS[scene];
  renderAll(state, els);
}

function restartGame(state, els) {
  const fresh = freshGameState();
  Object.assign(state, fresh);
  state.flags = fresh.flags;
  state.inventory = fresh.inventory;
  renderAll(state, els);
}

function wireControls(state, els) {
  for (const tab of els.tabs) {
    tab.addEventListener("click", () => changeScene(state, els, tab.dataset.scene));
  }
  els.restart.addEventListener("click", () => restartGame(state, els));
  els.playAgain.addEventListener("click", () => restartGame(state, els));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (state.selectedItem) {
        state.selectedItem = null;
        state.line = "Put away. Just clicking now.";
        renderAll(state, els);
      }
      return;
    }
    if (event.key === "r" || event.key === "R") {
      if (document.activeElement === document.body) restartGame(state, els);
      return;
    }
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const spots = [...els.hotspotLayer.querySelectorAll(".hotspot")];
    if (spots.length === 0) return;
    const current = spots.indexOf(document.activeElement);
    const next = event.key === "ArrowRight" ? (current + 1) % spots.length : (current - 1 + spots.length) % spots.length;
    spots[next].focus();
    event.preventDefault();
  });
  void SCENES;
}
