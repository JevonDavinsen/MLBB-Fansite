/* =========================================================
   BUILD, EMBLEM, SPELL & ATRIBUT per ARKETIPE
   Edit di sini kalau meta berubah. Override per hero bisa ditaruh
   di HERO_OVERRIDES di bagian bawah.
   attr = [Durability, Offense, Ability Effects] skala 0-100
   ========================================================= */
window.ARCHETYPES = {
  mm_crit: {
    label: "Marksman Crit / Burst",
    attr: [35, 90, 40],
    build: [
      ["Swift Boots", "Attack speed awal biar farming cepat"],
      ["Windtalker", "Move speed + attack speed, enak buat rotasi"],
      ["Berserker's Fury", "Critical chance & damage, inti damage"],
      ["Haas's Claws", "Lifesteal + crit, sustain di teamfight"],
      ["Blade of Despair", "Damage terbesar ke target low HP"],
      ["Malefic Roar", "Physical penetration lawan tank / armor tinggi"]
    ],
    emblem: { set: "Marksman", t1: "Swift", t2: "Weapons Master", t3: "Weakness Finder" },
    spell: ["Flicker", "Inspire"],
    tips: "Main aman di belakang tank. Kunci power spike di item ke-2 (Berserker's Fury)."
  },
  mm_as: {
    label: "Marksman Attack Speed / On-Hit",
    attr: [35, 85, 45],
    build: [
      ["Swift Boots", "Attack speed + magic resist kecil"],
      ["Corrosion Scythe", "On-hit damage & slow, inti attack speed"],
      ["Demon Hunter Sword", "Damage berdasarkan HP lawan, anti tank"],
      ["Golden Staff", "Basic attack memicu efek skill lebih sering"],
      ["Malefic Roar", "Tembus armor"],
      ["Wind of Nature", "Kebal physical damage sesaat untuk lolos burst"]
    ],
    emblem: { set: "Marksman", t1: "Swift", t2: "Weapons Master", t3: "Lethal Ignition" },
    spell: ["Flicker", "Inspire"],
    tips: "Jaga jarak dan terus basic attack. Paling kuat late game melawan tim tanky."
  },
  mm_magic: {
    label: "Marksman Magic Hybrid",
    attr: [35, 80, 55],
    build: [
      ["Arcane Boots", "Magic penetration"],
      ["Feather of Heaven", "Attack speed + magic power, cocok untuk hybrid"],
      ["Starlium Scythe", "True damage tambahan dari skill"],
      ["Genius Wand", "Mengurangi magic defense lawan"],
      ["Holy Crystal", "Magic power besar di late game"],
      ["Winter Crown", "Kebal sesaat saat diincar assassin"]
    ],
    emblem: { set: "Mage", t1: "Swift", t2: "Bargain Hunter", t3: "Lethal Ignition" },
    spell: ["Flicker", "Inspire"],
    tips: "Pakai kombinasi skill + basic attack. Hindari duel langsung melawan assassin."
  },
  mage_burst: {
    label: "Mage Burst",
    attr: [30, 85, 75],
    build: [
      ["Arcane Boots", "Magic penetration sejak awal"],
      ["Enchanted Talisman", "Cooldown & regen mana"],
      ["Lightning Truncheon", "Damage burst tambahan dari skill"],
      ["Holy Crystal", "Magic power besar"],
      ["Genius Wand", "Kurangi magic defense lawan"],
      ["Blood Wings", "HP + magic power, bertahan dari burst"]
    ],
    emblem: { set: "Mage", t1: "Rupture", t2: "Bargain Hunter", t3: "Impure Rage" },
    spell: ["Flicker", "Purify"],
    tips: "Clear wave cepat lalu rotasi bantu side lane. Combo dari semak untuk one-shot."
  },
  mage_dps: {
    label: "Mage Sustained Damage",
    attr: [35, 80, 70],
    build: [
      ["Magic Shoes", "Cooldown reduction"],
      ["Clock of Destiny", "HP, mana & magic power yang terus tumbuh"],
      ["Glowing Wand", "Burn & anti-heal lawan"],
      ["Ice Queen Wand", "Slow setiap kena skill"],
      ["Genius Wand", "Magic penetration"],
      ["Holy Crystal", "Scaling magic power late game"]
    ],
    emblem: { set: "Mage", t1: "Inspire", t2: "Bargain Hunter", t3: "Lethal Ignition" },
    spell: ["Flicker", "Purify"],
    tips: "Fokus poke dari jauh sebelum teamfight pecah. Posisi selalu di belakang frontline."
  },
  mage_bruiser: {
    label: "Mage Bruiser / Battle Mage",
    attr: [65, 70, 65],
    build: [
      ["Tough Boots", "Tahan crowd control & magic damage"],
      ["Concentrated Energy", "Spell vamp + HP, sustain di tengah fight"],
      ["Feather of Heaven", "Mempercepat basic attack untuk efek pasif"],
      ["Brute Force Breastplate", "Defense & move speed"],
      ["Oracle", "Memperkuat efek heal & shield"],
      ["Immortality", "Hidup lagi setelah mati"]
    ],
    emblem: { set: "Fighter", t1: "Firmness", t2: "Festival of Blood", t3: "Concussive Blast" },
    spell: ["Flicker", "Vengeance"],
    tips: "Masuk duluan setelah tank buka fight. Spell vamp jadi kunci bertahan."
  },
  fighter_exp: {
    label: "Fighter EXP Lane",
    attr: [70, 70, 55],
    build: [
      ["Warrior Boots", "Physical defense untuk duel lane"],
      ["War Axe", "Damage bertambah semakin lama bertarung"],
      ["Hunter Strike", "Penetration & kecepatan kejar"],
      ["Dominance Ice", "Anti-heal + kurangi attack speed lawan"],
      ["Athena's Shield", "Tahan burst magic"],
      ["Malefic Roar", "Tembus armor tank lawan"]
    ],
    emblem: { set: "Fighter", t1: "Firmness", t2: "Tenacity", t3: "Brave Smite" },
    spell: ["Vengeance", "Petrify"],
    tips: "Menang trade di level 2 & 4. Setelah turret pertama jatuh, rotasi ke mid atau Turtle."
  },
  fighter_jg: {
    label: "Fighter Jungler",
    attr: [60, 80, 50],
    build: [
      ["Ice Retribution", "Jungle item dengan slow untuk kejar"],
      ["Warrior Boots", "Defense dasar"],
      ["Hunter Strike", "Penetration + move speed burst"],
      ["War Axe", "Damage berkelanjutan"],
      ["Blade of Despair", "Eksekusi target sekarat"],
      ["Malefic Roar", "Anti armor"]
    ],
    emblem: { set: "Assassin", t1: "Rupture", t2: "Seasoned Hunter", t3: "Killing Spree" },
    spell: ["Retribution", ""],
    tips: "Ambil buff → gank lane terdekat. Kontrol Turtle & Lord adalah prioritas."
  },
  asn_jg: {
    label: "Assassin Physical Jungler",
    attr: [30, 90, 45],
    build: [
      ["Ice Retribution", "Slow untuk mengejar"],
      ["Rapid Boots", "Rotasi lebih cepat di luar combat"],
      ["Hunter Strike", "Penetration + burst speed"],
      ["Blade of Despair", "Damage besar ke target low HP"],
      ["Endless Battle", "True damage setelah skill"],
      ["Malefic Roar", "Physical penetration"]
    ],
    emblem: { set: "Assassin", t1: "Rupture", t2: "Seasoned Hunter", t3: "Killing Spree" },
    spell: ["Retribution", ""],
    tips: "Incar marksman & mage lawan. Jangan masuk duluan sebelum crowd control lawan habis."
  },
  asn_magic: {
    label: "Assassin Magic Jungler",
    attr: [30, 85, 60],
    build: [
      ["Flame Retribution", "Jungle item dengan burn & sustain"],
      ["Arcane Boots", "Magic penetration"],
      ["Starlium Scythe", "True damage tambahan setelah skill"],
      ["Genius Wand", "Kurangi magic defense"],
      ["Holy Crystal", "Magic power besar"],
      ["Winter Crown", "Bekukan diri saat terkunci"]
    ],
    emblem: { set: "Assassin", t1: "Rupture", t2: "Seasoned Hunter", t3: "Killing Spree" },
    spell: ["Retribution", ""],
    tips: "Combo cepat lalu keluar. Manfaatkan reset skill untuk membersihkan teamfight."
  },
  tank_roam: {
    label: "Tank Roamer",
    attr: [90, 35, 80],
    build: [
      ["Tough Boots (Conceal / Encourage)", "Roam item + tahan crowd control"],
      ["Dominance Ice", "Anti-heal & kurangi attack speed"],
      ["Athena's Shield", "Tahan magic burst"],
      ["Antique Cuirass", "Kurangi physical attack lawan"],
      ["Guardian Helmet", "HP besar + regen cepat"],
      ["Immortality", "Hidup lagi untuk inisiasi kedua"]
    ],
    emblem: { set: "Tank", t1: "Vitality", t2: "Tenacity", t3: "Concussive Blast" },
    spell: ["Flicker", "Vengeance"],
    tips: "Buka vision di semak, lindungi carry, dan cari flick-initiate saat lawan berkumpul."
  },
  tank_exp: {
    label: "Tank EXP Lane",
    attr: [90, 45, 65],
    build: [
      ["Tough Boots", "Tahan crowd control"],
      ["Thunder Belt", "True damage + slow dari skill"],
      ["Dominance Ice", "Anti-heal"],
      ["Radiant Armor", "Bertahan dari mage"],
      ["Cursed Helmet", "Aura damage untuk wave & teamfight"],
      ["Guardian Helmet", "Regen HP"]
    ],
    emblem: { set: "Tank", t1: "Vitality", t2: "Tenacity", t3: "Concussive Blast" },
    spell: ["Vengeance", "Petrify"],
    tips: "Tahan lane dengan sustain, lalu jadi frontline kedua di teamfight."
  },
  tank_jg: {
    label: "Tank Jungler",
    attr: [85, 50, 70],
    build: [
      ["Ice Retribution", "Jungle item + slow"],
      ["Tough Boots", "Tahan crowd control"],
      ["Cursed Helmet", "Clear jungle cepat"],
      ["Dominance Ice", "Anti-heal"],
      ["Thunder Belt", "True damage dari skill"],
      ["Athena's Shield", "Magic defense"]
    ],
    emblem: { set: "Tank", t1: "Vitality", t2: "Wilderness Blessing", t3: "Concussive Blast" },
    spell: ["Retribution", ""],
    tips: "Fokus objektif & inisiasi. Tidak perlu kill banyak — buka ruang buat carry."
  },
  support: {
    label: "Support / Healer",
    attr: [50, 35, 85],
    build: [
      ["Magic Shoes (Favor)", "Roam item + cooldown reduction"],
      ["Flask of the Oasis", "Memperkuat heal & shield ke teman"],
      ["Fleeting Time", "Ultimate lebih cepat tersedia"],
      ["Necklace of Durance", "Anti-heal lawan"],
      ["Athena's Shield", "Bertahan dari burst"],
      ["Immortality", "Asuransi teamfight"]
    ],
    emblem: { set: "Support", t1: "Inspire", t2: "Pull Yourself Together", t3: "Focusing Mark" },
    spell: ["Flicker", "Revitalize"],
    tips: "Ikuti carry utama, jaga posisi di belakang, simpan heal/shield untuk burst lawan."
  }
};

/* Deskripsi lane */
window.LANES = {
  "EXP":    { icon: "⚔︎", desc: "Lane pengalaman di sisi atas. Duel 1v1, butuh sustain & durability." },
  "Gold":   { icon: "◎",  desc: "Lane emas. Tempat marksman farming aman bersama roamer." },
  "Mid":    { icon: "✦",  desc: "Lane tengah. Mage clear wave lalu rotasi bantu lane lain." },
  "Jungle": { icon: "❖",  desc: "Hutan. Farm buff & monster, gank, dan amankan Turtle/Lord." },
  "Roam":   { icon: "⛨",  desc: "Roamer. Buka vision, lindungi tim, inisiasi teamfight." }
};

/* Override per hero (opsional). Contoh:
   "Fanny": { spell: ["Retribution",""], tips: "..." } */
window.HERO_OVERRIDES = {
  "Fanny":  { tips: "Selalu cek energi sebelum masuk. Kabel di dinding = mobilitas, jangan buang ke tempat terbuka." },
  "Ling":   { tips: "Bergerak di atas dinding untuk menghindari vision. Masuk setelah crowd control lawan terpakai." },
  "Kagura": { tips: "Kuasai pola payung: lempar → tarik → tukar posisi. Combo burst dari jarak aman." },
  "Franco": { tips: "Hook dari semak dengan sudut sempit. Buff patch ini membuat Franco lebih aman diambil." },
  "Karrie": { tips: "Bug damage pasif sudah diperbaiki di patch terbaru — kembali jadi anti-tank yang solid." },
  "Dori":   { tips: "Hero baru. Detail skill & atribut resmi belum tersedia — data akan diperbarui." }
};
