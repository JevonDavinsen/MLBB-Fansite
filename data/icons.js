/* =========================================================
   IKON ORIGINAL Web MLBB (SVG garis, viewBox 24x24).
   Desain sendiri — bukan salinan ikon in-game.
   ========================================================= */
window.ICON_PATHS = {
  /* Role / emblem set */
  Tank:      "M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z M12 7v10",
  Fighter:   "M5 19L17 7M14 4l6 0 0 6M8 20l-4 0 0-4 M5 5l14 14M4 8V4h4M20 16v4h-4",
  Assassin:  "M12 2l2.6 9L12 13l-2.6-2z M7.5 14h9 M12 14v6 M10 20.5h4",
  Mage:      "M12 3v3M12 18v3M3 12h3M18 12h3 M12 8l1.6 2.4L16 12l-2.4 1.6L12 16l-1.6-2.4L8 12l2.4-1.6z M6 6l1.5 1.5M16.5 16.5L18 18M18 6l-1.5 1.5M7.5 16.5L6 18",
  Marksman:  "M12 4.5a7.5 7.5 0 1 0 0 15a7.5 7.5 0 1 0 0-15z M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M12 2v4M12 18v4M2 12h4M18 12h4",
  Support:   "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z M12 9.5v5M9.5 12h5",

  /* Lane */
  EXP:       "M14.5 3.5L20.5 3.5 20.5 9.5 10 20 4 14z M7 17l-3 3 M13 7l4 4",
  Gold:      "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z M12 7v10 M14.5 9.2c-.6-.8-1.5-1.2-2.5-1.2-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-1.9-.4-2.5-1.2",
  Mid:       "M12 3l7 9-7 9-7-9z M12 3v18 M5 12h14",
  Jungle:    "M5 19C5 10 10 5 19 5c0 9-5 14-14 14z M5 19l8-8 M9 11v4M13 7v4",
  Roam:      "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M15.5 8.5l-2 5-5 2 2-5z",

  /* Battle spells */
  Flicker:     "M13 2L5 13.5h6L10 22l9-12h-6z",
  Retribution: "M7 20c-1-5 1-8 3-10M12 20c0-6 1-9 3-12M17 20c0-4 1-6 2-8 M5 6l3 2M11 3l1 3",
  Inspire:     "M6 13l6-6 6 6 M6 19l6-6 6 6 M12 3v2",
  Purify:      "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5",
  Vengeance:   "M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z M9 9l6 6M15 9l-6 6",
  Petrify:     "M12 3l8 4.5v9L12 21l-8-4.5v-9z M12 12l8-4.5M12 12L4 7.5M12 12v9",
  Revitalize:  "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z M12 8v8M8 12h8",
  Execute:     "M5 4h14l-3 7H8z M12 11v9 M9 20h6",
  Aegis:       "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7l4 2v3c0 2.2-1.6 3.8-4 5-2.4-1.2-4-2.8-4-5V9z",
  Sprint:      "M4 6l6 6-6 6M11 6l6 6-6 6M18 6v12",
  Arrival:     "M12 3c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 M12 8a4 4 0 1 0 4 4 M3 12h5",
  Flameshot:   "M12 21c-4 0-6-2.7-6-6 0-4 4-6 4-10 2 1 4 3.5 4 6 1-1 1.5-2 1.5-3 1.5 1.5 2.5 4 2.5 7 0 3.3-2 6-6 6z",

  /* Item kategori */
  boots:    "M8 3h5v9l6 3c1 .5 2 1.5 2 3v2H4v-4c0-1.5 1-3 2-3.5L8 12z M4 18h17",
  physical: "M15 3h6v6L9 21l-6-6z M5 13l6 6 M3 21l3-3",
  crit:     "M12 3l2.2 6.8H21l-5.6 4 2.2 6.8L12 16.6l-5.6 4 2.2-6.8L3 9.8h6.8z",
  speed:    "M12 3a9 9 0 1 0 9 9 M12 12l5-5 M12 3v3M3 12h3M12 18v3",
  magic:    "M12 3a5 5 0 1 0 0 10a5 5 0 1 0 0-10z M12 13v8 M9 21h6 M10.5 7.5l1.5 1.5",
  defense:  "M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z",
  heal:     "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z M12 11v6M9 14h6",
  jungle:   "M6 20c0-6 2-10 5-13M11 20c0-5 2-9 5-12M16 20c0-3 1-6 3-8",
  roam:     "M6 21V4 M6 4h11l-2.5 4L17 12H6",

  /* Talent tier */
  tier:     "M12 3l8 4.5v9L12 21l-8-4.5v-9z"
};

/* Peta item → kategori ikon */
window.ITEM_CAT = (name) => {
  const n = name.toLowerCase();
  if (/boots|shoes/.test(n)) return /roam|conceal|encourage|favor/.test(n) ? "roam" : "boots";
  if (/retribution/.test(n)) return "jungle";
  if (/berserker|blade of despair|haas/.test(n)) return "crit";
  if (/windtalker|corrosion|golden staff|demon hunter/.test(n)) return "speed";
  if (/oasis|concentrated|oracle/.test(n)) return "heal";
  if (/talisman|truncheon|holy crystal|genius|clock|glowing|ice queen|starlium|feather|winter crown|fleeting|necklace|blood wings/.test(n)) return "magic";
  if (/athena|antique|guardian|dominance|radiant|thunder|cursed|brute|immortality|wind of nature/.test(n)) return "defense";
  return "physical";
};

window.CAT_GRAD = {
  boots:"linear-gradient(145deg,#8e9eab,#4b5a66)", physical:"linear-gradient(145deg,#e35d5b,#8b1e1e)",
  crit:"linear-gradient(145deg,#f7b733,#c0531a)", speed:"linear-gradient(145deg,#f09819,#b5491b)",
  magic:"linear-gradient(145deg,#7f7fd5,#3b2d8f)", defense:"linear-gradient(145deg,#4b79a1,#1f3550)",
  heal:"linear-gradient(145deg,#38c98a,#11735a)", jungle:"linear-gradient(145deg,#5a9e3a,#24521c)",
  roam:"linear-gradient(145deg,#26b0c9,#145f8a)"
};

window.icon = (key, size = 24, stroke = 1.6) => {
  const d = ICON_PATHS[key] || ICON_PATHS.tier;
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
};

/* Artwork abstrak original per hero (dibuat dari nama → pola unik) */
window.heroArt = (name, role) => {
  let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => ((h = (h * 1103515245 + 12345) >>> 0) / 4294967296);
  const rings = Array.from({ length: 5 }, (_, i) => {
    const cx = 20 + rnd() * 60, cy = 15 + rnd() * 70, r = 18 + rnd() * 40;
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#fff" stroke-opacity="${(0.06 + rnd() * 0.12).toFixed(2)}" stroke-width="${(0.3 + rnd() * 1.2).toFixed(2)}"/>`;
  }).join("");
  const rays = Array.from({ length: 7 }, () => {
    const a = rnd() * Math.PI * 2, len = 30 + rnd() * 50;
    return `<line x1="50" y1="62" x2="${(50 + Math.cos(a) * len).toFixed(1)}" y2="${(62 + Math.sin(a) * len).toFixed(1)}" stroke="#fff" stroke-opacity=".08" stroke-width=".6"/>`;
  }).join("");
  const glowX = (25 + rnd() * 50).toFixed(0), glowY = (20 + rnd() * 30).toFixed(0);
  const d = ICON_PATHS[role] || ICON_PATHS.tier;
  return `<svg class="art-svg" viewBox="0 0 100 133" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><radialGradient id="g${h}" cx="${glowX}%" cy="${glowY}%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <rect width="100" height="133" fill="url(#g${h})"/>${rays}${rings}
    <g transform="translate(26 38) scale(2)" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></g>
  </svg>`;
};
