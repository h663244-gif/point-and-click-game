// Painted scenes for Gull Rock Light: every background and figure is drawn
// here with SVG shapes and gradients — no borrowed art, no external assets.
// Each scene function returns one SVG that fills the stage.

export function sceneArtSvg(scene, flags) {
  if (scene === "cliff") return cliffSceneSvg();
  if (scene === "lantern") return lanternSceneSvg(flags);
  return cottageSceneSvg();
}

function cottageSceneSvg() {
  return `<svg viewBox="0 0 1240 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Painted cottage interior">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a38"/><stop offset="1" stop-color="#4d3822"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a2c"/><stop offset="1" stop-color="#3a2817"/></linearGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3a52"/><stop offset="1" stop-color="#4a7a96"/></linearGradient>
    <radialGradient id="fireglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd97a" stop-opacity=".85"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1240" height="500" fill="url(#wall)"/>
  <rect y="380" width="1240" height="120" fill="url(#floor)"/>
  <ellipse cx="620" cy="452" rx="330" ry="34" fill="#8a3a2a"/>
  <ellipse cx="620" cy="450" rx="290" ry="28" fill="#a84f38"/>
  <ellipse cx="620" cy="448" rx="230" ry="20" fill="#c96a48"/>
  <rect x="60" y="40" width="1240" height="14" fill="#2e1e10"/>
  <rect x="1040" y="60" width="150" height="180" rx="8" fill="#2e1e10"/>
  <rect x="1052" y="72" width="126" height="156" fill="url(#night)"/>
  <path d="M1052 150 L1178 150 L1178 228 L1052 228 Z" fill="#314f66"/>
  <g stroke="#9fc7dd" stroke-width="3" opacity=".8"><path d="M1080 80 L1072 130 M1120 80 L1112 140 M1160 84 L1152 128"/></g>
  <circle cx="1108" cy="106" r="16" fill="#f4ead2" opacity=".9"/>
  <rect x="230" y="180" width="240" height="200" rx="10" fill="#5a3d22"/>
  <rect x="245" y="195" width="210" height="90" rx="6" fill="#3a2817"/>
  <rect x="245" y="300" width="210" height="66" rx="6" fill="#7a5636"/>
  <circle cx="300" cy="240" r="9" fill="#ffcf5c"/><circle cx="400" cy="240" r="9" fill="#ffcf5c"/>
  <rect x="560" y="200" width="180" height="180" rx="14" fill="#33302c"/>
  <ellipse cx="650" cy="390" rx="130" ry="34" fill="url(#fireglow)"/>
  <path d="M610 380 L615 300 Q650 250 685 300 L690 380 Z" fill="#1c1a18"/>
  <path d="M625 380 Q632 320 650 295 Q668 320 675 380 Z" fill="#ff7a2c"/>
  <path d="M638 380 Q644 340 650 322 Q656 340 662 380 Z" fill="#ffd97a"/>
  <rect x="545" y="180" width="210" height="22" rx="8" fill="#4d3822"/>
  <rect x="560" y="150" width="34" height="34" rx="5" fill="#8a2f2f"/><rect x="604" y="150" width="34" height="34" rx="5" fill="#2f5a8a"/><rect x="648" y="150" width="34" height="34" rx="5" fill="#3f7a4a"/>
  <g><rect x="884" y="270" width="92" height="110" rx="14" fill="#5a3a22"/><ellipse cx="930" cy="330" rx="52" ry="58" fill="#3d5a74"/><circle cx="930" cy="262" r="30" fill="#e8b08a"/><path d="M900 252 Q930 224 960 252 Q940 240 930 250 Q920 240 900 252Z" fill="#e8e8e8"/><rect x="912" y="238" width="36" height="12" rx="6" fill="#e8e8e8"/><path d="M916 288 Q930 300 944 288 Q930 296 916 288Z" fill="#5a3a2a"/><path d="M902 288 Q918 276 930 288 Q942 276 958 288 L958 316 L902 316Z" fill="#e8e8e8"/><rect x="880" y="380" width="100" height="16" rx="8" fill="#5a3d22"/></g>
  <g><ellipse cx="120" cy="406" rx="42" ry="24" fill="#2b2b30"/><circle cx="104" cy="380" r="20" fill="#2b2b30"/><path d="M92 366 L88 348 L100 362Z" fill="#2b2b30"/><path d="M116 366 L120 348 L108 362Z" fill="#2b2b30"/><circle cx="98" cy="378" r="3" fill="#ffd97a"/><circle cx="110" cy="378" r="3" fill="#ffd97a"/></g>
  </svg>`;
}

function cliffSceneSvg() {
  return `<svg viewBox="0 0 1240 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Painted cliff path in a storm">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16283a"/><stop offset=".6" stop-color="#33566e"/><stop offset="1" stop-color="#7a9ab0"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5a74"/><stop offset="1" stop-color="#17324a"/></linearGradient>
    <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5a60"/><stop offset="1" stop-color="#33333a"/></linearGradient>
  </defs>
  <rect width="1240" height="500" fill="url(#sky)"/>
  <g fill="#e8f2f6"><circle cx="240" cy="52" r="3"/><circle cx="430" cy="34" r="2.5"/><circle cx="620" cy="56" r="3"/><circle cx="700" cy="30" r="2"/><circle cx="1010" cy="44" r="3"/><circle cx="1180" cy="120" r="2.5"/></g>
  <circle cx="180" cy="90" r="34" fill="#f4ead2" opacity=".7"/>
  <g stroke="#cfe3ec" stroke-width="3" opacity=".55"><path d="M120 60 L112 110 M300 40 L292 100 M520 70 L512 120 M760 50 L752 110 M980 80 L972 130 M1160 50 L1152 100"/></g>
  <path d="M820 40 L860 40 L848 190 L832 190 Z" fill="#22303c"/>
  <path d="M810 40 L870 40 L862 24 L818 24 Z" fill="#31424e"/>
  <circle cx="840" cy="62" r="14" fill="#ffd97a"/>
  <path d="M840 62 L1040 40 M840 62 L1040 84" stroke="#ffe9a8" stroke-width="5" opacity=".35"/>
  <rect x="0" y="300" width="1240" height="110" fill="url(#sea)"/>
  <g fill="#e8f2f6" opacity=".8"><path d="M60 330 Q120 312 180 330 T300 330 T420 330 T540 330 T660 330 T780 330 T900 330 T1020 330 T1140 330" stroke="#e8f2f6" stroke-width="6" fill="none"/><path d="M100 368 Q160 352 220 368 T340 368 T460 368 T580 368 T700 368 T820 368 T940 368 T1060 368" stroke="#e8f2f6" stroke-width="5" fill="none" opacity=".6"/></g>
  <path d="M0 380 L260 380 L340 300 L520 300 L620 380 L1240 380 L1240 500 L0 500 Z" fill="url(#rock)"/>
  <path d="M0 430 Q300 400 620 432 T1240 428 L1240 500 L0 500 Z" fill="#4a4a52"/>
  <path d="M300 300 L330 380 M480 300 L470 380" stroke="#2c2c32" stroke-width="5"/>
  <g><rect x="330" y="180" width="26" height="130" fill="#3a2c1c"/><rect x="470" y="180" width="26" height="130" fill="#3a2c1c"/><rect x="330" y="180" width="166" height="18" fill="#4d3a22"/><rect x="345" y="205" width="12" height="105" fill="#222"/><rect x="375" y="205" width="12" height="105" fill="#222"/><rect x="405" y="205" width="12" height="105" fill="#222"/><rect x="435" y="205" width="12" height="105" fill="#222"/><rect x="465" y="205" width="12" height="105" fill="#222"/><circle cx="472" cy="248" r="10" fill="#ffcf5c"/></g>
  <g><path d="M720 380 L720 280 L800 280 L800 380 Z" fill="#6b4a2c"/><path d="M700 282 L820 282 L800 246 L740 246 Z" fill="#8a3a2a"/><rect x="748" y="310" width="44" height="70" rx="6" fill="#3a2817"/><circle cx="770" cy="346" r="5" fill="#ffcf5c"/></g>
  <g fill="#e8e8e8"><path d="M120 130 Q150 104 182 128 Q160 124 150 136 Q140 124 120 130Z"/><path d="M150 132 L146 150 L154 138 L158 152 L162 136Z"/></g>
  </svg>`;
}

function lanternSceneSvg(flags) {
  const lit = flags && flags.lampLit;
  const beam = lit ? '<g opacity=".55"><path d="M620 210 L150 120 L150 190 L620 240Z" fill="#ffe9a8"/><path d="M620 210 L1090 120 L1090 190 L620 240Z" fill="#ffe9a8"/></g>' : "";
  const glow = lit ? '<ellipse cx="620" cy="230" rx="220" ry="90" fill="#ffd97a" opacity=".35"/>' : '<ellipse cx="620" cy="230" rx="150" ry="60" fill="#ffd97a" opacity=".12"/>';
  return `<svg viewBox="0 0 1240 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Painted lantern room">
  <defs>
    <linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a58"/><stop offset="1" stop-color="#1e2c38"/></linearGradient>
    <radialGradient id="lampglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1240" height="500" fill="url(#room)"/>
  <rect x="80" y="60" width="170" height="200" rx="10" fill="#101c26"/><rect x="96" y="76" width="138" height="168" fill="#2f5a74"/>
  <rect x="990" y="60" width="170" height="200" rx="10" fill="#101c26"/><rect x="1006" y="76" width="138" height="168" fill="#2f5a74"/>
  <g stroke="#9fc7dd" stroke-width="3" opacity=".7"><path d="M120 90 L112 140 M180 90 L172 150 M1030 90 L1022 140 M1090 90 L1082 150"/></g>
  ${beam}
  <rect x="0" y="420" width="1240" height="80" fill="#2c3a46"/>
  <ellipse cx="620" cy="250" rx="240" ry="150" fill="url(#lampglow)"/>
  ${glow}
  <rect x="560" y="330" width="120" height="92" rx="10" fill="#4a3a28"/>
  <path d="M570 330 L585 190 L655 190 L670 330Z" fill="#33302c"/>
  <rect x="592" y="150" width="56" height="46" rx="8" fill="${lit ? "#fff3c4" : "#6a6a72"}"/>
  <rect x="580" y="138" width="80" height="18" rx="8" fill="#22252a"/>
  <rect x="600" y="112" width="40" height="28" rx="6" fill="#22252a"/>
  <path d="M560 196 L680 196 M556 220 L684 220 M552 244 L688 244" stroke="#8a94a0" stroke-width="4" opacity=".8"/>
  <g><rect x="200" y="330" width="150" height="90" rx="10" fill="#5a3d22"/><rect x="216" y="306" width="118" height="30" rx="6" fill="#f4ead2"/><path d="M228 318 L320 318 M228 326 L300 326" stroke="#4a4a52" stroke-width="3"/><rect x="216" y="344" width="14" height="60" fill="#3a2817"/><rect x="320" y="344" width="14" height="60" fill="#3a2817"/></g>
  <g><path d="M1060 420 L1100 300 L1140 420Z" fill="#3a2c1c"/><path d="M1075 380 L1125 380 M1082 350 L1118 350" stroke="#222" stroke-width="5"/></g>
  </svg>`;
}

export function elinFigureSvg(lit) {
  const flame = lit
    ? '<circle cx="66" cy="86" r="10" fill="#ffd97a"/><circle cx="66" cy="86" r="5" fill="#fff3c4"/>'
    : '<circle cx="66" cy="86" r="8" fill="#8a94a0"/>';
  return `<svg viewBox="0 0 92 168" role="img" aria-label="Elin, the lighthouse keeper">
  <ellipse cx="46" cy="160" rx="34" ry="7" fill="rgba(0,0,0,.35)"/>
  <path d="M46 22 L30 62 L24 150 L40 150 L46 96 L52 150 L68 150 L62 62Z" fill="#c94f32"/>
  <path d="M30 62 L18 108 L28 110 L36 72Z" fill="#a83e28"/>
  <circle cx="46" cy="18" r="13" fill="#e8b08a"/>
  <path d="M32 16 Q46 2 60 16 L60 8 Q46 -2 32 8Z" fill="#3a2c22"/>
  <path d="M28 12 Q46 -8 64 12 L62 4 Q46 -6 30 4Z" fill="#ffcf5c"/>
  <rect x="58" y="76" width="16" height="26" rx="5" fill="#3a3a42"/>
  ${flame}
  <rect x="60" y="70" width="12" height="6" rx="3" fill="#22252a"/>
  </svg>`;
}

export function itemIconSvg(icon) {
  if (icon === "lantern") return `<svg viewBox="0 0 40 40"><rect x="13" y="10" width="14" height="20" rx="4" fill="#ffd97a" stroke="#4a2c00" stroke-width="2"/><path d="M16 10 Q20 3 24 10" fill="none" stroke="#4a2c00" stroke-width="2"/><rect x="11" y="28" width="18" height="4" rx="2" fill="#4a2c00"/></svg>`;
  if (icon === "notebook") return `<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="28" rx="3" fill="#f4ead2" stroke="#4a2c00" stroke-width="2"/><path d="M14 14 L28 14 M14 20 L28 20 M14 26 L24 26" stroke="#4a4a52" stroke-width="2"/></svg>`;
  if (icon === "key") return `<svg viewBox="0 0 40 40"><circle cx="14" cy="14" r="7" fill="none" stroke="#ffcf5c" stroke-width="4"/><path d="M19 19 L32 32 M27 27 L32 22 M30 30 L35 25" stroke="#ffcf5c" stroke-width="4" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 40 40"><path d="M10 16 L26 16 L30 32 L12 32Z" fill="#57c7b8" stroke="#123" stroke-width="2"/><path d="M26 18 L34 10" stroke="#123" stroke-width="3" stroke-linecap="round"/><rect x="8" y="30" width="24" height="4" rx="2" fill="#123"/></svg>`;
}
