// Game state and world data for Gull Rock Light: flags, inventory, hotspots
// and the line Elin says when she first enters each scene. The engine in
// engine.js decides what happens when the player acts on these.

export const SCENES = ["cottage", "cliff", "lantern"];

export const SCENE_INTROS = {
  cottage: "Back in the cottage. The fire is warm, Tom is dozing, and Pip owns the rug.",
  cliff: "Salt wind, driving rain, and the gate ahead. The boat shed might hold something useful.",
  lantern: "Up here the wind sings through the glass. The great lamp waits — cold, dry, and dark.",
};

export function freshGameState() {
  return {
    scene: "cottage",
    speaker: "Elin",
    line: "The storm is getting worse. First, I should search the cottage — something here will help me reach the lamp.",
    selectedItem: null,
    inventory: ["lantern", "notebook"],
    flags: {
      metTom: false,
      readNote: false,
      hasKey: false,
      lanternLit: false,
      gateOpen: false,
      hasOil: false,
      lampFilled: false,
      lampLit: false,
      won: false,
      pettedCat: false,
    },
    clicks: 0,
    startedAt: Date.now(),
    elinX: 46,
  };
}

export const ITEMS = {
  lantern: { id: "lantern", name: "Lantern", icon: "lantern" },
  notebook: { id: "notebook", name: "Notebook", icon: "notebook" },
  key: { id: "key", name: "Copper Key", icon: "key" },
  oil: { id: "oil", name: "Oil Can", icon: "oil" },
};

export const HOTSPOTS = [
  { id: "desk", scene: "cottage", label: "Old Desk", x: 22, y: 62 },
  { id: "fireplace", scene: "cottage", label: "Fireplace", x: 52, y: 58 },
  { id: "tom", scene: "cottage", label: "Old Tom", x: 76, y: 60 },
  { id: "window", scene: "cottage", label: "Storm Window", x: 88, y: 30 },
  { id: "cat", scene: "cottage", label: "Pip the Cat", x: 10, y: 82 },
  { id: "gate", scene: "cliff", label: "Cliff Gate", x: 30, y: 52 },
  { id: "shed", scene: "cliff", label: "Boat Shed", x: 62, y: 62 },
  { id: "rocks", scene: "cliff", label: "The Rocks", x: 86, y: 72 },
  { id: "gull", scene: "cliff", label: "Storm Gull", x: 12, y: 26 },
  { id: "lamp", scene: "lantern", label: "The Great Lamp", x: 50, y: 46 },
  { id: "lens", scene: "lantern", label: "Glass Lens", x: 76, y: 34 },
  { id: "logbook", scene: "lantern", label: "Keeper's Logbook", x: 20, y: 68 },
  { id: "stairs", scene: "lantern", label: "Winding Stairs", x: 88, y: 76 },
];

export function progressSteps(flags) {
  return [
    { key: "key", done: flags.hasKey },
    { key: "flame", done: flags.lanternLit },
    { key: "gate", done: flags.gateOpen },
    { key: "lamp", done: flags.lampLit },
  ];
}

export function progressCount(flags) {
  return progressSteps(flags).filter((s) => s.done).length;
}
