// Dialogue for Gull Rock Light: every line the game can say, chosen by what
// the player has already done. Old Tom remembers the player's progress, so his
// lines change as flags change. Wrong-item lines always give a hint, and a few
// inspect lines change once the world has changed around them.

export function tomLine(flags) {
  if (flags.lampLit) return "Tom: I knew you'd do it, lass. The light's back, and so is my tea.";
  if (flags.gateOpen) return "Tom: Gate's open, flame's lit — now oil the great lamp and carry your fire up. Mind the stairs.";
  if (flags.lanternLit) return "Tom: There's your flame. The cliff gate wants the copper key from my old desk. I hid it there myself, years back.";
  if (flags.hasKey) return "Tom: You found my key! Now light your lantern at the fire — a cold lamp never lit the great one.";
  if (flags.metTom) return "Tom: Still here, Elin? Check my old desk drawer. I forget things, but drawers remember.";
  return "Tom: Elin! Storm's up and the lamp's out. My old desk keeps a copper key — start there, and don't forget your lantern.";
}

export function inspectLine(hotspotId, flags) {
  switch (hotspotId) {
    case "desk":
      return flags.hasKey
        ? "The drawer hangs open and empty. The note still reads: “Key for the gate. Mind the gulls.”"
        : "Elin: A drawer full of old charts… and a copper key! Taken. The note says it opens the cliff gate.";
    case "fireplace":
      return flags.lanternLit
        ? "The fire crackles, pleased with itself. My lantern burns bright now."
        : "Elin: A good fire. If I select my lantern and use it here, I can carry a flame with me.";
    case "window":
      return flags.gateOpen
        ? "Elin: Through the rain I can see it — the lamp's beam, sweeping the sea. The boat is coming in."
        : "Elin: Rain hammers the glass. Out past the rocks, the supply boat's lights are already turning toward Gull Rock.";
    case "cat":
      return flags.pettedCat
        ? "Pip purrs and head-butts my hand. She has decided the storm is my problem, not hers."
        : "Pip the cat blinks slowly, unimpressed by heroics. She purrs anyway. The storm feels a little smaller.";
    case "gate":
      return flags.gateOpen
        ? "The cliff gate stands open, rain dripping from its hinges. The lantern room waits above."
        : "Elin: Locked tight, and rusted by forty storms. It needs the copper key — select the key, then click the gate.";
    case "shed":
      return flags.hasOil
        ? "The shed door bangs in the wind. I already took the oil can; the shelves hold only rope and gull feathers."
        : "Elin: Inside the shed: rope, nets — and an oil can, still heavy. Taken! The great lamp drinks oil, not wishes.";
    case "rocks":
      return flags.gateOpen
        ? "Elin: From the rocks, the lit lamp throws a road of gold across the water. Worth every wet boot."
        : "Elin: The rocks are slick and the sea is furious. The shed up the path is the only dry thing out here.";
    case "gull":
      return "A storm gull screams and wheels away. Elin: Even the gulls have gone home. The lamp is my job alone.";
    case "lamp":
      if (flags.lampLit) return "The great lamp turns slowly, throwing its beam across the storm. Beautiful. Done.";
      if (flags.lampFilled) return "Elin: The lamp is full of oil and waiting. One lit lantern, held close, and Gull Rock wakes up.";
      return "Elin: The great lamp is cold and dry. It needs oil first — then a flame. The oil can lives in the boat shed.";
    case "lens":
      return "Elin: The glass lens is polished clean. It only needs the lamp behind it to be lit.";
    case "logbook":
      return logbookLine(flags);
    case "stairs":
      return "Elin: The winding stairs lead back down to the cliff path. The lamp is up here — stay and finish it.";
    default:
      return "Elin: Nothing new here.";
  }
}

export function logbookLine(flags) {
  const done = [];
  if (flags.hasKey) done.push("found Tom's copper key");
  if (flags.lanternLit) done.push("lit my lantern");
  if (flags.gateOpen) done.push("opened the cliff gate");
  if (flags.hasOil) done.push("fetched the oil can");
  if (flags.lampFilled) done.push("filled the great lamp");
  if (done.length === 0) return "The logbook's last entry, in Tom's shaky hand: “Lamp out. Storm coming. Elin will know what to do.” No pressure, then.";
  return `My log so far: I ${done.join(", ")}. The lamp ${flags.lampLit ? "is lit — Gull Rock shines." : "still waits."}`;
}

export function useLine(itemId, hotspotId, flags) {
  if (hotspotId === "fireplace" && itemId === "lantern") {
    return flags.lanternLit
      ? "Elin: My lantern is already lit — no need to toast it twice."
      : "Elin: I hold the lantern to the fire… it catches! A small, brave flame. Now I can carry light anywhere.";
  }
  if (hotspotId === "gate" && itemId === "key") {
    return flags.gateOpen
      ? "Elin: The gate is already open. Through we go."
      : "Elin: The copper key turns with a rusty groan… the cliff gate swings open! The lantern room is above.";
  }
  if (hotspotId === "lamp" && itemId === "oil") {
    return flags.lampFilled
      ? "Elin: The lamp is already full. Oil everywhere else would just make the floor slippery."
      : "Elin: I pour the oil in, slow and steady. The great lamp is full — now it only needs my lantern's flame.";
  }
  if (hotspotId === "lamp" && itemId === "lantern") {
    if (!flags.lampFilled) return "Elin: Not yet — the lamp is dry. Oil first, from the boat shed, then flame.";
    if (!flags.lanternLit) return "Elin: My lantern is cold. Light it at the cottage fireplace first, then come back.";
    return "Elin: Flame meets wick — the great lamp roars awake!";
  }
  const hints = {
    desk: "Elin: That won't open the drawer. Hands work better here — just click the desk.",
    fireplace: "Elin: The fire wants nothing but the lantern. Select the lantern, then click the fireplace.",
    gate: "Elin: The gate only answers to the copper key. Find it in Tom's desk, select it, then click the gate.",
    lamp: "Elin: The great lamp wants oil, then a lit lantern. In that order. Check the boat shed for oil.",
    lens: "Elin: The lens is already clean. It needs no item — it needs the lamp behind it to burn.",
    logbook: "Elin: The logbook wants words, not objects. Just click it to read what I've done.",
    shed: "Elin: Nothing to use here — just click the shed to look inside.",
    rocks: "Elin: The rocks want nothing. They already have the whole sea.",
    gull: "Elin: The gull accepts no bribes. It has the storm, and that is enough.",
    window: "Elin: The window wants nothing. The storm is doing quite enough on its own.",
    cat: "Elin: Pip accepts admiration only. No item required.",
    tom: "Tom: Kind of you, but I need nothing but a lit lamp and a dry chair.",
    stairs: "Elin: No item needed — the stairs just need feet.",
  };
  return hints[hotspotId] || "Elin: That does nothing here. Try another hotspot — or select nothing and just click.";
}

export function openingLine() {
  return "The storm is getting worse. First, I should search the cottage — something here will help me reach the lamp.";
}
