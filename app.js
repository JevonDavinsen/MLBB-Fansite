/* Mobile Legends: Bang Bang (fan site) — single-page app (hash routing, tanpa framework) */
(() => {
  const $ = (s, el = document) => el.querySelector(s);

  /* Kartu hero 3D: geser untuk memutar 360°, ada inersia, dan ikut gerak HP (gyro). */
  function init3D() {
    const stage = document.getElementById("stage3d"), card = document.getElementById("card3d");
    if (!stage || !card) return;
    const model = document.getElementById("model3d");
    if (model) {   // tampilan awal: kartu; model 3D baru dimuat saat dipilih
      document.querySelectorAll(".seg3d button").forEach(b => b.onclick = () => {
        document.querySelectorAll(".seg3d button").forEach(x => x.classList.toggle("on", x === b));
        const m = b.dataset.v === "model"; model.hidden = !m; stage.hidden = m;
        const f = model.querySelector("iframe");
        if (m && !f.src) f.src = f.dataset.src;
      });
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ry = -18, rx = 4, vy = 0, vx = 0, drag = false, lx = 0, ly = 0, lt = 0, idle = 0;
    let gy = 0, gx = 0, gyroOn = false, base = null;
    const glares = card.querySelectorAll(".glare3d");

    stage.addEventListener("pointerdown", e => {
      drag = true; lx = e.clientX; ly = e.clientY; lt = performance.now(); vy = vx = 0;
      stage.setPointerCapture(e.pointerId); stage.classList.add("grab");
    });
    stage.addEventListener("pointermove", e => {
      if (!drag) return;
      const now = performance.now(), dt = Math.max(1, now - lt);
      const dx = e.clientX - lx, dy = e.clientY - ly;
      ry += dx * 0.55; rx = Math.max(-35, Math.min(35, rx - dy * 0.35));
      vy = dx * 0.55 / dt * 16; vx = -dy * 0.35 / dt * 16;
      lx = e.clientX; ly = e.clientY; lt = now;
    });
    const end = () => { drag = false; idle = 0; stage.classList.remove("grab"); };
    stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);

    const onTilt = e => {
      if (e.gamma == null) return;
      if (!base) base = { b: e.beta, g: e.gamma };
      gyroOn = true;
      gy = Math.max(-40, Math.min(40, (e.gamma - base.g) * 1.2));
      gx = Math.max(-25, Math.min(25, -(e.beta - base.b) * 0.8));
    };
    const btn = document.getElementById("gyroBtn");
    const DOE = matchMedia("(pointer: coarse)").matches ? window.DeviceOrientationEvent : null;  // gyro cuma di HP/tablet
    if (DOE && typeof DOE.requestPermission === "function") {
      btn.hidden = false;   // iPhone/iPad perlu izin dulu
      btn.onclick = () => DOE.requestPermission().then(r => {
        if (r === "granted") { addEventListener("deviceorientation", onTilt); btn.hidden = true; }
        else btn.textContent = "Izin gerak ditolak";
      }).catch(() => btn.textContent = "Gerak HP tidak tersedia");
    } else if (DOE) addEventListener("deviceorientation", onTilt);

    let t0 = performance.now();
    (function loop(t) {
      if (!document.body.contains(card)) { removeEventListener("deviceorientation", onTilt); return; }
      const dt = Math.min(50, t - t0); t0 = t;
      if (!drag) {
        ry += vy; rx += vx; vy *= 0.95; vx *= 0.9;
        rx += (4 - rx) * 0.04;          // pelan-pelan balik tegak
        if (Math.abs(vy) < 0.05) idle += dt;
        if (!reduce && !gyroOn && idle > 1500) ry += 0.12;  // putar pelan saat didiamkan
      }
      const Y = ry + gy, X = rx + gx;
      card.style.transform = `rotateX(${X}deg) rotateY(${Y}deg)`;
      const a = ((Y % 360) + 360) % 360;
      glares.forEach(g => g.style.backgroundPosition = `${50 + Math.sin(a * Math.PI / 180) * 60}% ${50 - X * 1.5}%`);
      stage.style.setProperty("--sh", (0.6 + 0.4 * Math.abs(Math.cos(a * Math.PI / 180))).toFixed(2));
      requestAnimationFrame(loop);
    })(t0);
  }
  const app = $("#app");

  /* ---------- Data prep ---------- */
  const ROLE_GRAD = {
    Tank:      "linear-gradient(160deg,#4b6cb7,#182848)",
    Fighter:   "linear-gradient(160deg,#c0392b,#5b1010)",
    Assassin:  "linear-gradient(160deg,#6a3093,#1e0b33)",
    Mage:      "linear-gradient(160deg,#2b5876,#4e4376)",
    Marksman:  "linear-gradient(160deg,#e0a030,#7a3b08)",
    Support:   "linear-gradient(160deg,#11998e,#0b3d36)"
  };
  const ROLES = ["Tank", "Fighter", "Assassin", "Mage", "Marksman", "Support"];
  const LANE_ORDER = ["EXP", "Jungle", "Mid", "Gold", "Roam"];
  const slug = n => n.toLowerCase().replace(/['.]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const initials = n => n.replace(/[^A-Za-z ]/g, " ").split(/\s+/).filter(Boolean).map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const buffSet = new Set(PATCH.buffs.map(b => b.hero));
  const nerfSet = new Set(PATCH.nerfs.map(b => b.hero));

  const HEROES = HEROES_RAW.map(([name, roles, lanes, arch, diff, spec]) => {
    const r = roles.split("/"), l = lanes.split("/");
    return {
      name, slug: slug(name), roles: r, lanes: l, arch, diff, spec,
      grad: ROLE_GRAD[r[0]] || "#333",
      img: `img/heroes/${slug(name)}.png`,
      isNew: name === "Dori",
      ...(HERO_OVERRIDES[name] || {})
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
  const bySlug = Object.fromEntries(HEROES.map(h => [h.slug, h]));
  const byName = Object.fromEntries(HEROES.map(h => [h.name, h]));

  /* Foto opsional: img/heroes/<slug>.png / .jpg / .webp — kalau tidak ada, artwork abstrak tetap tampil */
  window.__imgNext = el => {
    const tries = ["jpg", "webp"], i = +(el.dataset.i || 0);
    if (i < tries.length) { el.dataset.i = i + 1; el.src = `img/heroes/${el.dataset.s}.${tries[i]}`; }
    else el.remove();
  };
  /* data/photos.js (dibuat cek-foto.py) memberi tahu foto mana yang ada, jadi tidak ada request ke file yang belum ada */
  const PH = window.PHOTOS;
  const imgTag = h => {
    if (PH && !PH.heroes[h.slug]) return "";
    const src = PH ? `img/heroes/${encodeURIComponent(PH.heroes[h.slug])}` : h.img;
    return `<img src="${src}" data-s="${h.slug}" data-i="${PH ? 9 : 0}" alt="${h.name}" loading="lazy" onerror="__imgNext(this)">`;
  };
  const art = h => heroArt(h.name, h.roles[0]);
  /* ---------- Skin (ensiklopedia) ---------- */
  const tierColor = t => (SKIN_TIERS.find(x => x.id === t) || {}).color || "#888";
  /* Skin: entri pertama = default; tier hanya dari SKIN_TIER (kalau pasti) */
  const skinsOf = h => {
    const list = SKINS[h.name] || [];
    if (!list.length) return [["Default", "Default"]];
    return list.map((n, i) => [n, i === 0 ? "Default" : (SKIN_TIER[h.name + "|" + n] || "")]);
  };
  window.__skinNext = el => {
    const tries = ["jpg", "webp"], i = +(el.dataset.i || 0);
    if (i < tries.length) { el.dataset.i = i + 1; el.src = el.src.replace(/\.\w+$/, "." + tries[i]); }
    else el.remove();
  };
  const skinCard = (h, [name, tier]) => {
    const P = window.PHOTOS, ph = P && tier === "Default" ? P.heroes[h.slug] : null, sp = P && tier !== "Default" ? (P.skins[h.slug] || {})[slug(name)] : null;
    const src = tier === "Default" ? (ph ? `img/heroes/${encodeURIComponent(ph)}` : (P ? "" : h.img)) : (sp ? `img/skins/${h.slug}/${encodeURIComponent(sp)}` : (P ? "" : `img/skins/${h.slug}/${slug(name)}.png`));    return `<a class="hcard skin" href="#hero-${h.slug}" style="--g:${h.grad}">
      ${heroArt(h.name + name, h.roles[0])}<div class="mono">${initials(name)}</div>
      ${src ? `<img src="${src}" alt="${name}" loading="lazy" onerror="__skinNext(this)">` : ""}<div class="shade"></div>
      ${tier ? `<span class="tag" style="color:${tierColor(tier)}">${tier}</span>` : ""}
      <div class="meta"><div class="nm">${name}</div><div class="rl">${h.name}</div></div></a>`;
  };
  const heroCard = h => {
    const tag = h.isNew ? `<span class="tag new">Baru</span>` : buffSet.has(h.name) ? `<span class="tag buff">▲ Buff</span>` : nerfSet.has(h.name) ? `<span class="tag">▼ Nerf</span>` : "";
    return `<a class="hcard" href="#hero-${h.slug}" style="--g:${h.grad}">
      ${art(h)}<div class="mono">${initials(h.name)}</div>${imgTag(h)}<div class="shade"></div>
      <span class="role-ico">${icon(h.roles[0], 16, 1.8)}</span>
      ${tag}
      <div class="meta"><div class="nm">${h.name}</div><div class="rl">${h.roles.join(" · ")}</div></div>
    </a>`;
  };

  /* ---------- Ribbon & footer ---------- */
  $("#ribbon").innerHTML = `Patch ${PATCH.version} sudah live — ${PATCH.buffs.length} hero di-buff. <a href="#patch">Lihat perubahan</a>`;
  $("#lastUpdated").textContent = PATCH.updated;

  /* ---------- Pages ---------- */
  function home() {
    const feat = FEATURED.map(n => byName[n]).filter(Boolean).slice(0, 5);
    const next = TOURNAMENTS.upcoming[0];
    return `
    <section class="hero-banner">
      <div class="wrap">
        <p class="eyebrow">Mobile Legends: Bang Bang</p>
        <h1 class="h-hero">Semua hero.<br>Satu tempat.</h1>
        <p class="lead">${HEROES.length} hero lengkap dengan build, emblem, dan lane terbaik.</p>
        <div class="cta"><a class="btn" href="#heroes">Jelajahi hero</a><a class="link" href="#patch">Patch ${PATCH.version}</a></div>
      </div>
      <div class="stage">${feat.map(heroCard).join("")}</div>
    </section>

    <section class="section">
      <div class="wrap center reveal">
        <p class="eyebrow">Patch ${PATCH.version} · ${PATCH.date}</p>
        <h2 class="h1">${PATCH.headline}</h2>
        <p class="lead" style="max-width:680px;margin:14px auto 0">${PATCH.summary}</p>
        <div class="cta"><a class="link" href="#patch">Baca catatan patch</a><a class="link" href="#patch-rekomendasi">Rekomendasi hero & item</a></div>
      </div>
    </section>

    <div class="tiles">
      <a class="tile black reveal" href="#turnamen">
        <p class="eyebrow">Turnamen berikutnya</p>
        <h2 class="h2">${next.name}</h2>
        <p class="lead">${next.place}</p>
        <p class="lead countdown" data-countdown="2027-01-23">—</p>
        <span class="link" style="margin-top:12px">Jadwal & hasil</span>
        <div class="art">🏆</div>
      </a>
      <a class="tile light reveal" href="#heroes">
        <p class="eyebrow">Panduan hero</p>
        <h2 class="h2">Build yang pas.<br>Setiap role.</h2>
        <p class="lead">Item, emblem, spell, dan lane — untuk tiap hero.</p>
        <span class="link" style="margin-top:12px">Pilih hero</span>
        <div class="art" style="display:flex;gap:10px;font-size:0">${ROLES.map(r => `<span style="width:48px;height:124px;border-radius:24px;background:${ROLE_GRAD[r]};color:#fff;display:flex;align-items:flex-end;justify-content:center;padding-bottom:12px">${icon(r, 22, 1.8)}</span>`).join("")}</div>
      </a>
    </div>

    <section class="section gray">
      <div class="wide">
        <div class="center reveal" style="margin-bottom:40px">
          <h2 class="h1">Telusuri per role.</h2>
          <p class="lead">Tank sampai Support — pilih gaya mainmu.</p>
        </div>
        <div class="grid reveal" style="padding:0;grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">
          ${ROLES.map(r => `<a class="hcard" style="--g:${ROLE_GRAD[r]};aspect-ratio:1" href="#heroes-${r.toLowerCase()}">
            ${heroArt(r, r)}<div class="mono big-ico">${icon(r, 64, 1.2)}</div><div class="shade"></div>
            <div class="meta"><div class="nm">${r}</div><div class="rl">${HEROES.filter(h => h.roles.includes(r)).length} hero</div></div></a>`).join("")}
        </div>
      </div>
    </section>`;
  }

  function heroes(params) {
    const st = { role: params.get("role") || "Semua", lane: params.get("lane") || "Semua", q: "" };
    setTimeout(() => {
      const draw = () => {
        const list = HEROES.filter(h =>
          (st.role === "Semua" || h.roles.includes(st.role)) &&
          (st.lane === "Semua" || h.lanes.includes(st.lane)) &&
          (!st.q || h.name.toLowerCase().includes(st.q)));
        $("#grid").innerHTML = list.map(heroCard).join("") || `<p class="lead">Hero tidak ditemukan.</p>`;
        $("#count").textContent = `${list.length} hero`;
        document.querySelectorAll("[data-role]").forEach(c => c.classList.toggle("on", c.dataset.role === st.role));
        document.querySelectorAll("[data-lane]").forEach(c => c.classList.toggle("on", c.dataset.lane === st.lane));
      };
      document.querySelectorAll("[data-role]").forEach(c => c.onclick = () => { st.role = c.dataset.role; draw(); });
      document.querySelectorAll("[data-lane]").forEach(c => c.onclick = () => { st.lane = c.dataset.lane; draw(); });
      $("#filterQ").oninput = e => { st.q = e.target.value.trim().toLowerCase(); draw(); };
      draw();
    });
    return `
    <section class="patch-head" style="padding-bottom:32px">
      <div class="wrap"><h1 class="h-hero">Hero.</h1><p class="lead">Klik hero untuk melihat statistik, build, emblem, dan lane.</p></div>
    </section>
    <div class="toolbar"><div class="wide">
      <div class="chips">${["Semua", ...ROLES].map(r => `<button class="chip" data-role="${r}">${r}</button>`).join("")}</div>
      <span class="sep"></span>
      <div class="chips">${["Semua", ...LANE_ORDER].map(l => `<button class="chip" data-lane="${l}">${l === "Semua" ? "Semua lane" : l}</button>`).join("")}</div>
      <input class="filter-input" id="filterQ" placeholder="Cari nama hero" type="search">
    </div></div>
    <div class="wide"><p class="count" id="count"></p><div class="grid" id="grid"></div></div>`;
  }

  function heroDetail(s) {
    const h = bySlug[s];
    if (!h) return `<section class="section center"><h1 class="h1">Hero tidak ditemukan.</h1><div class="cta"><a class="btn" href="#heroes">Kembali</a></div></section>`;
    const A = ARCHETYPES[h.arch];
    const tips = h.tips || A.tips;
    /* Build per hero (data/hero-builds.js, riset dari panduan publik terbaru); template archetype hanya cadangan */
    const HB = (window.HERO_BUILDS || {})[h.name];
    const itemDesc = n => { for (const g of ITEMS) { const f = g.items.find(x => x[0] === n); if (f) return f[2]; } return ""; };
    const buildList = HB ? HB.items.map(n => [n, itemDesc(n)]) : A.build;
    const emb = HB ? HB.emblem : A.emblem;
    const spell = HB ? HB.spell : (h.spell || A.spell);
    const srcHost = HB && HB.src ? HB.src.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] : "";
    const srcLine = HB ? `${HB.conf === "low" ? "Data build untuk hero ini masih sedikit. " : ""}Sumber: build komunitas terbaru, <a href="${HB.src}" target="_blank" rel="noopener">${srcHost}</a>${HB.date ? ` · ${HB.date}` : ""}` : "Perkiraan berdasarkan tipe hero — build spesifik belum tersedia.";
    const lanes = h.lanes;
    const status = buffSet.has(h.name) ? `<span class="pill">▲ Di-buff patch ${PATCH.version}</span>` : nerfSet.has(h.name) ? `<span class="pill">▼ Di-nerf patch ${PATCH.version}</span>` : "";
    const firstSpell = HB ? spell[0] : (h.arch.endsWith("jg") || h.arch === "asn_magic" || h.arch === "tank_jg" ? "Retribution" : spell[0]);
    const attr = [["Durability", A.attr[0]], ["Offense", A.attr[1]], ["Ability Effects", A.attr[2]], ["Difficulty", h.diff * 10]];
    const idx = HEROES.indexOf(h), prev = HEROES[(idx - 1 + HEROES.length) % HEROES.length], next = HEROES[(idx + 1) % HEROES.length];

    setTimeout(() => document.querySelectorAll(".bar-fill").forEach(b => b.style.width = b.dataset.w + "%"), 60);
    setTimeout(init3D, 0);

    return `
    <section class="detail-top" style="--g:${h.grad}">
      <div class="bigmono">${initials(h.name)}</div>
      <div class="wrap wrap3d">
        <div class="title3d">
          <a class="back" href="#heroes">Semua hero</a>
          <p class="eyebrow" style="color:rgba(255,255,255,.7)">${h.roles.join(" / ")}</p>
          <h1 class="h-hero">${h.name}</h1>
        </div>
        <div class="center3d">
        ${(() => { const M = (window.MODELS3D || {})[h.name]; return M ? `
          <div class="seg3d" role="tablist"><button class="on" data-v="card">Kartu</button><button data-v="model">Model 3D</button></div>
          <div class="model3d" id="model3d" hidden>
            <iframe title="Model 3D ${h.name} oleh ${M.by}" data-src="https://sketchfab.com/models/${M.uid}/embed?autostart=1&ui_theme=dark&ui_hint=2&ui_watermark=0&dnt=1&transparent=1" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen loading="lazy"></iframe>
            <p class="credit3d">Model fan art oleh <a href="https://sketchfab.com/3d-models/${M.uid}" target="_blank" rel="noopener">${M.by}</a> di Sketchfab${M.note ? ` · ${M.note}` : ""}. Geser untuk memutar 360°.</p>
          </div>` : ""; })()}
        <div class="stage3d" id="stage3d" aria-label="Kartu 3D ${h.name}, geser untuk memutar">
          <div class="card3d" id="card3d">
            <div class="face3d front" style="background:${h.grad}">${art(h)}<span class="mono3d">${initials(h.name)}</span>${imgTag(h)}<div class="glare3d"></div></div>
            <div class="face3d rear" style="background:${h.grad}">
              <div class="back-in">
                <p class="b-role">${h.roles.join(" / ")}</p>
                <p class="b-name">${h.name}</p>
                <p class="b-spec">${h.spec}</p>
                <p class="b-lane">Lane: ${lanes.join(" / ")}</p>
                <p class="b-brand">Mobile Legends: Bang Bang</p>
              </div>
              <div class="glare3d"></div>
            </div>
          </div>
          <div class="shadow3d"></div>
          <p class="hint3d"><span>⟲ Geser untuk memutar 360°</span><button class="gyro-btn" id="gyroBtn" hidden>Aktifkan gerak HP</button></p>
        </div>
        </div>
        <div class="side3d">
          <p class="lead" style="color:rgba(255,255,255,.8)">${h.spec}</p>
          <div class="pills"><span class="pill">Lane: ${lanes.join(" / ")}</span><span class="pill">${A.label}</span>${status}${h.isNew ? `<span class="pill">Hero baru</span>` : ""}</div>
        </div>
      </div>
    </section>

    <section class="section gray">
      <div class="wrap cards">
        <div class="card reveal">
          <h3>Statistik</h3><p class="sub">Atribut perkiraan berdasarkan role & gaya main.</p>
          ${attr.map(([k, v]) => `<div class="bar"><div class="bar-top"><span>${k}</span><b>${Math.round(v / 10)}/10</b></div><div class="bar-track"><div class="bar-fill" data-w="${v}"></div></div></div>`).join("")}
        </div>

        <div class="card reveal">
          <h3>Rekomendasi Lane</h3><p class="sub">Lane utama ditandai gelap, alternatif biru.</p>
          <div class="lanes">${LANE_ORDER.map(l => {
            const cls = l === lanes[0] ? "main" : lanes.includes(l) ? "alt" : "";
            return `<div class="lane ${cls}"><div class="i">${icon(l, 26, 1.6)}</div><b>${l}</b><small>${cls === "main" ? "Utama" : cls === "alt" ? "Alternatif" : "—"}</small></div>`;
          }).join("")}</div>
          <p class="lane-desc"><b>${lanes[0]}:</b> ${LANES[lanes[0]].desc}</p>
        </div>

        <div class="card span2 reveal">
          <h3>Rekomendasi Build</h3><p class="sub">Urutan pembelian dari kiri ke kanan. <span class="src">${srcLine}</span></p>
          <div class="build">${buildList.map(([n, w], i) => `<div class="item"><div class="ico" style="background:${CAT_GRAD[ITEM_CAT(n)]}"><small>${i + 1}</small>${icon(ITEM_CAT(n), 34, 1.5)}</div><div class="nm">${n}</div><div class="why">${w}</div></div>`).join("")}</div>
        </div>

        <div class="card reveal">
          <h3>Rekomendasi Emblem</h3><p class="sub">Emblem dan talent tiap tier.</p>
          <div class="emblem">
            <div class="emb"><span class="eico set" style="background:${ROLE_GRAD[emb.set] || "linear-gradient(135deg,#6e6e73,#1d1d1f)"}">${icon(emb.set, 26, 1.6)}</span><small>Emblem</small><b>${emb.set}</b></div>
            ${[1, 2, 3].map(t => `<div class="emb"><span class="eico t${t}">${icon("tier", 26, 1.4)}<i>${"I".repeat(t)}</i></span><small>Talent ${t}</small><b>${emb["t" + t]}</b></div>`).join("")}
          </div>
        </div>

        <div class="card reveal">
          <h3>Battle Spell</h3><p class="sub">Pilihan utama dan alternatif.</p>
          <div class="emblem">
            <div class="emb"><span class="eico spell">${icon(firstSpell, 26, 1.6)}</span><small>Utama</small><b>${firstSpell}</b></div>
            ${spell[1] ? `<div class="emb"><span class="eico spell alt">${icon(spell[1], 26, 1.6)}</span><small>Alternatif</small><b>${spell[1]}</b></div>` : HB ? "" : `<div class="emb"><span class="eico spell alt">${icon("Jungle", 26, 1.6)}</span><small>Wajib</small><b>Jungler</b></div>`}
          </div>
        </div>

        <div class="card span2 reveal">
          <h3>Skin</h3><p class="sub">${skinsOf(h).length} skin, termasuk skin bawaan. Sumber: Mobile Legends Wiki (Fandom).</p>
          <div class="skin-row">${skinsOf(h).map(s => skinCard(h, s)).join("")}</div>        </div>

        <div class="card span2 reveal">
          <h3>Tips bermain</h3><p class="sub">Ringkas, langsung dipakai.</p>
          <p class="tip">${tips}</p>
        </div>
      </div>
      <div class="wrap" style="display:flex;justify-content:space-between;margin-top:40px">
        <a class="link" href="#hero-${prev.slug}" style="direction:ltr">‹ ${prev.name}</a>
        <a class="link" href="#hero-${next.slug}">${next.name}</a>
      </div>
    </section>`;
  }

  const changeRow = (c, kind) => {
    const h = byName[c.hero];
    const label = { buff: "Buff", nerf: "Nerf", fix: "Penyesuaian" }[kind];
    return `<a class="change" href="${h ? "#hero-" + h.slug : "#patch"}">
      <div class="av" style="--g:${h ? h.grad : "#888"}">${h ? art(h) + `<span>${initials(h.name)}</span>` + imgTag(h) : "?"}</div>
      <div><span class="badge ${kind}">${label}</span><b>${c.hero}</b><p>${c.note}</p></div></a>`;
  };

  function patch() {
    return `
    <section class="patch-head">
      <div class="wrap">
        <span class="ver">Patch ${PATCH.version} · ${PATCH.date}</span>
        <h1 class="h-hero">${PATCH.headline}</h1>
        <p class="lead" style="max-width:680px;margin:14px auto 0">${PATCH.summary}</p>
      </div>
    </section>
    <section class="section gray" style="padding-top:64px">
      <div class="wrap">
        <h2 class="h2 reveal" style="margin-bottom:24px">Hero di-buff</h2>
        <div class="changes reveal">${PATCH.buffs.map(c => changeRow(c, "buff")).join("")}</div>

        <h2 class="h2 reveal" style="margin:56px 0 24px">Hero di-nerf</h2>
        ${PATCH.nerfs.length ? `<div class="changes reveal">${PATCH.nerfs.map(c => changeRow(c, "nerf")).join("")}</div>` : `<p class="lead reveal">Tidak ada nerf di patch ini.</p>`}

        <h2 class="h2 reveal" style="margin:56px 0 24px">Penyesuaian</h2>
        <div class="changes reveal">${PATCH.fixes.map(c => changeRow(c, "fix")).join("")}</div>

        <div id="rekomendasi" style="scroll-margin-top:120px"></div>
        <h2 class="h2 reveal" style="margin:72px 0 8px">Rekomendasi patch ini</h2>
        <p class="lead reveal" style="margin-bottom:24px">Hero dan item yang layak dipakai setelah perubahan di patch ${PATCH.version}. Rekomendasi editorial, bukan data resmi Moonton.</p>
        <h3 class="reveal" style="font-size:22px;margin-bottom:16px">Hero rekomendasi</h3>
        <div class="grid reveal" style="padding:0 0 24px;grid-template-columns:repeat(auto-fill,minmax(min(200px,45%),1fr))">
          ${PATCH.picks.map(p => { const h = byName[p.hero]; return h ? `<div>${heroCard(h)}<p style="font-size:14px;color:var(--ink2);margin-top:10px;line-height:1.4">${p.why}</p></div>` : ""; }).join("")}
        </div>
        <h3 class="reveal" style="font-size:22px;margin:32px 0 16px">Item rekomendasi</h3>
        <div class="changes reveal">${PATCH.items.map(i => `<div class="change" style="cursor:default"><div class="av" style="--g:${CAT_GRAD[ITEM_CAT(i.name)]}">${icon(ITEM_CAT(i.name), 28, 1.5)}</div><div><b>${i.name}</b><p>${i.why}</p></div></div>`).join("")}</div>

        <h2 class="h2 reveal" style="margin:72px 0 8px">Yang akan datang</h2>
        ${[PATCH.upcoming, PATCH.testServer].map(n => `<div class="notice reveal"><h4>${n.title}${n.verified ? "" : `<span class="warn">Belum resmi</span>`}</h4><p>${n.note}</p></div>`).join("")}

        <div class="sources reveal"><p class="fine">Sumber</p>${PATCH.sources.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}</div>
      </div>
    </section>`;
  }

  function turnamen() {
    const T = TOURNAMENTS;
    return `
    <section class="patch-head">
      <div class="wrap">
        <span class="ver">Esports MLBB</span>
        <h1 class="h-hero">Turnamen.</h1>
        <p class="lead">Turnamen resmi — yang akan datang dan yang sudah lewat.</p>
      </div>
    </section>
    <section class="section dark">
      <div class="wrap">
        <h2 class="h1 reveal" style="margin-bottom:32px">Akan datang.</h2>
        <div class="tlist">${T.upcoming.map(t => `
          <a class="tour reveal" href="${t.link}" target="_blank" rel="noopener">
            <div><span class="tier">${t.tier}</span><h3>${t.name}</h3><p>${t.place}<br>${t.note}</p></div>
            <div class="right"><div class="big">${t.date}</div><div class="small">Prize pool ${t.prize}</div></div>
          </a>`).join("")}</div>
      </div>
    </section>
    <section class="section gray">
      <div class="wrap">
        <h2 class="h1 reveal" style="margin-bottom:32px">Sudah lewat.</h2>
        <div class="tlist">${T.past.map(t => `
          <a class="tour reveal" href="${t.link}" target="_blank" rel="noopener">
            <div><span class="tier">${t.tier}</span><h3>${t.name}</h3><p>${t.date}</p></div>
            <div class="right"><div class="small">Juara</div><div class="big">🏆 ${t.champion}${t.verified ? "" : `<span class="warn">Perlu dicek</span>`}</div><div class="small">Runner-up: ${t.runnerUp}</div></div>
          </a>`).join("")}</div>
        <p class="fine" style="margin-top:28px">Data turnamen dari Liquipedia, esports.gg dan situs resmi MPL. Klik kartu untuk detail bracket.</p>
      </div>
    </section>`;
  }

  function skinPage() {
    /* Skin bawaan (Default) dulu, pakai foto hero; lalu skin tambahan */
    const all = HEROES.flatMap(h => skinsOf(h).map(s => [h, s]));
    const nDef = all.filter(([, s]) => s[1] === "Default").length, nExtra = all.length - nDef;
    const nLegend = all.filter(([, s]) => s[1] === "Legend").length;
    const st = { f: "Semua", role: "Semua", q: "" };
    setTimeout(() => {
      const draw = () => {
        const list = all.filter(([h, s]) =>
          (st.f === "Semua" || s[1] === st.f) &&
          (st.role === "Semua" || h.roles.includes(st.role)) &&
          (!st.q || (s[0] + " " + h.name).toLowerCase().includes(st.q)));
        $("#skinGrid").innerHTML = list.slice(0, st.limit || 120).map(([h, s]) => skinCard(h, s)).join("") || `<p class="lead">Skin tidak ditemukan.</p>`;
        $("#skinCount").textContent = `${list.length} skin`;
        $("#more").hidden = list.length <= (st.limit || 120);
        document.querySelectorAll("[data-f]").forEach(c => c.classList.toggle("on", c.dataset.f === st.f));
        document.querySelectorAll("[data-sr]").forEach(c => c.classList.toggle("on", c.dataset.sr === st.role));
      };
      document.querySelectorAll("[data-f]").forEach(c => c.onclick = () => { st.f = c.dataset.f; st.limit = 120; draw(); });
      document.querySelectorAll("[data-sr]").forEach(c => c.onclick = () => { st.role = c.dataset.sr; st.limit = 120; draw(); });
      $("#skinQ").oninput = e => { st.q = e.target.value.trim().toLowerCase(); st.limit = 120; draw(); };
      $("#more").onclick = () => { st.limit = (st.limit || 120) + 120; draw(); };
      draw();
    });
    return `
    <section class="patch-head" style="padding-bottom:32px">
      <div class="wrap"><h1 class="h-hero">Skin.</h1>
      <p class="lead">Daftar Lengkap Skin MLBB</p></div>
    </section>
    <div class="toolbar"><div class="wide">
      <div class="chips">${[["Semua", "Semua skin"], ["Default", "Bawaan"], ["Legend", "Legend"]].map(([t, l]) => `<button class="chip" data-f="${t}">${l}</button>`).join("")}</div>
      <span class="sep"></span>
      <div class="chips">${["Semua", ...ROLES].map(r => `<button class="chip" data-sr="${r}">${r === "Semua" ? "Semua role" : r}</button>`).join("")}</div>
      <input class="filter-input" id="skinQ" placeholder="Cari skin atau hero" type="search">
    </div></div>
    <div class="wide"><p class="count" id="skinCount"></p><div class="grid" id="skinGrid"></div>
    <div class="center" style="padding-bottom:24px"><button class="btn" id="more">Tampilkan lebih banyak</button></div>
    <p class="fine" style="padding-bottom:48px">Nama skin dari Mobile Legends Wiki (Fandom, CC-BY-SA). Tier baru ditampilkan untuk skin Legend yang sudah pasti.</p></div>`;
  }

  window.__itemImgNext = el => {
    const tries = ["jpg", "webp"], i = +(el.dataset.i || 0);
    if (i < tries.length) { el.dataset.i = i + 1; el.src = el.src.replace(/\.\w+$/, "." + tries[i]); }
    else el.remove();
  };
  function itemPage() {
    const total = ITEMS.reduce((n, g) => n + g.items.length, 0);
    const st = { cat: "Semua", kind: "final", q: "" };
    setTimeout(() => {
      const draw = () => {
        const groups = ITEMS.filter(g => st.cat === "Semua" || g.cat === st.cat).map(g => [g, g.items.filter(([n, k]) =>
          (st.kind === "semua" || k === st.kind) && (!st.q || n.toLowerCase().includes(st.q)))]).filter(([, l]) => l.length);
        $("#itemList").innerHTML = groups.map(([g, l]) => `
          <div class="ach-group"><div class="ach-head"><span class="gi" style="background:${CAT_GRAD[g.icon]}">${icon(g.icon, 20, 1.7)}</span><div><h3>${g.cat}</h3><p class="sub" style="margin:2px 0 0">${g.desc}</p></div><span class="cnt">${l.length}</span></div>
          <div class="item-grid">${l.map(([n, k, d]) => {
            const cat = ITEM_CAT(n) === "physical" ? g.icon : ITEM_CAT(n);
            return `<div class="icard"><div class="iico" style="background:${CAT_GRAD[cat] || CAT_GRAD[g.icon]}">${icon(cat, 30, 1.5)}<img src="img/items/${slug(n)}.png" alt="" loading="lazy" onerror="__itemImgNext(this)"></div>
              <div><b>${n}</b>${k === "komponen" ? `<span class="kind">Komponen</span>` : ""}<p>${d}</p></div></div>`;
          }).join("")}</div></div>`).join("") || `<p class="lead">Item tidak ditemukan.</p>`;
        document.querySelectorAll("[data-icat]").forEach(c => c.classList.toggle("on", c.dataset.icat === st.cat));
        document.querySelectorAll("[data-kind]").forEach(c => c.classList.toggle("on", c.dataset.kind === st.kind));
      };
      document.querySelectorAll("[data-icat]").forEach(c => c.onclick = () => { st.cat = c.dataset.icat; draw(); });
      document.querySelectorAll("[data-kind]").forEach(c => c.onclick = () => { st.kind = c.dataset.kind; draw(); });
      $("#itemQ").oninput = e => { st.q = e.target.value.trim().toLowerCase(); draw(); };
      draw();
    });
    return `
    <section class="patch-head" style="padding-bottom:32px">
      <div class="wrap"><h1 class="h-hero">Item.</h1>
      <p class="lead">${total} item dalam ${ITEMS.length} kategori, dari item final sampai komponen.</p></div>
    </section>
    <div class="toolbar"><div class="wide">
      <div class="chips">${["Semua", ...ITEMS.map(g => g.cat)].map(c => `<button class="chip" data-icat="${c}">${c === "Semua" ? "Semua kategori" : c}</button>`).join("")}</div>
      <span class="sep"></span>
      <div class="chips"><button class="chip" data-kind="final">Item final</button><button class="chip" data-kind="komponen">Komponen</button><button class="chip" data-kind="semua">Semua</button></div>
      <input class="filter-input" id="itemQ" placeholder="Cari item" type="search">
    </div></div>
    <section class="section gray" style="padding-top:40px"><div class="wide"><div id="itemList"></div>
    <p class="fine">Nama & kategori item dari Mobile Legends Wiki (Fandom, CC-BY-SA); deskripsi ditulis ulang.</p></div></section>`;
  }

  function achievementPage() {
    const total = ACHIEVEMENTS.reduce((n, g) => n + g.items.length, 0);
    return `
    <section class="patch-head">
      <div class="wrap">
        <span class="ver">${total} achievement · ${ACHIEVEMENTS.length} kategori</span>
        <h1 class="h-hero">Achievement.</h1>
        <p class="lead" style="max-width:640px;margin:14px auto 0">Semua achievement di Mobile Legends dan cara mendapatkannya.</p>
        <div class="chips" style="justify-content:center;margin-top:28px">${ACHIEVEMENTS.map((g, i) => `<a class="chip" href="#achievement" onclick="document.getElementById('ach-${i}').scrollIntoView({behavior:'smooth'});return false">${g.cat}</a>`).join("")}</div>
      </div>
    </section>
    <section class="section gray" style="padding-top:56px">
      <div class="wrap">
        ${ACHIEVEMENTS.map((g, i) => `
        <div class="ach-group reveal" id="ach-${i}">
          <div class="ach-head"><span class="gi">${icon(g.icon, 20, 1.7)}</span><div><h3>${g.cat}</h3><p class="sub" style="margin:2px 0 0">${g.desc}</p></div><span class="cnt">${g.items.length}</span></div>
          <div class="ach-grid">${g.items.map(([n, d]) => `<div class="ach"><div class="medal">★</div><div class="ach-body"><b>${n}</b><p>${d}</p></div></div>`).join("")}</div>
        </div>`).join("")}
        <p class="fine">Nama achievement dari Mobile Legends Wiki (Fandom, CC-BY-SA); syarat ditulis ulang. Achievement event satu kali tidak dimasukkan.</p>
      </div>
    </section>`;
  }

  /* ---------- Status Foto (ceklist foto yang sudah/belum ada) ---------- */
  function fotoPage() {
    const P = window.PHOTOS || { heroes: {}, items: {}, skins: {} };
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const heroRows = HEROES.map(h => ({ name: h.name, file: `img/heroes/${h.slug}.png`, ok: !!P.heroes[h.slug] }));
    const itemRows = ITEMS.flatMap(g => g.items.map(([n]) => ({ name: n, file: `img/items/${slug(n)}.png`, ok: !!P.items[slug(n)], cat: g.cat })));
    const skinHeroes = HEROES.map(h => {
      const have = P.skins[h.slug] || {};
      const list = (SKINS[h.name] || []).slice(1).map(n => ({ name: n, file: `img/skins/${h.slug}/${slug(n)}.png`, ok: !!have[slug(n)] }));
      return { h, list, done: list.filter(x => x.ok).length };
    }).filter(x => x.list.length);
    const skinAll = skinHeroes.flatMap(x => x.list);
    const bar = (label, rows, id) => {
      const done = rows.filter(r => r.ok).length, pct = rows.length ? Math.round(done / rows.length * 100) : 0;
      return `<a class="fbar" href="#foto" data-jump="${id}"><div class="fbar-top"><b>${label}</b><span>${done} / ${rows.length}</span></div>
        <div class="fbar-track"><i style="width:${pct}%"></i></div><small>${rows.length - done} belum ada · ${pct}%</small></a>`;
    };
    const rowsHtml = rows => rows.map(r => `<li class="${r.ok ? "ok" : "miss"}"><span class="dot"></span><span class="fn">${esc(r.name)}</span><code>${esc(r.file.split("/").pop())}</code></li>`).join("");
    const block = (id, title, folder, rows) => `
      <div class="fsec reveal" id="${id}">
        <div class="fsec-head"><h2 class="h2">${title}</h2><p class="sub">Simpan di folder <code>${folder}</code></p></div>
        <ul class="flist" data-list>${rowsHtml(rows)}</ul>
      </div>`;
    const skinBlock = `
      <div class="fsec reveal" id="f-skin">
        <div class="fsec-head"><h2 class="h2">Foto skin</h2><p class="sub">Folder per hero: <code>img/skins/&lt;nama-hero&gt;/</code>. Skin Default otomatis pakai foto hero.</p></div>
        ${skinHeroes.map(x => `<details class="fskin" data-done="${x.done === x.list.length}"><summary><span class="fn">${esc(x.h.name)}</span><code>img/skins/${x.h.slug}/</code><span class="cnt">${x.done}/${x.list.length}</span></summary>
          <p class="wikilink"><a href="https://mobile-legends.fandom.com/wiki/${encodeURIComponent(x.h.name.replace(/ /g, "_"))}#Artwork" target="_blank" rel="noopener">Buka gambar skin ${esc(x.h.name)} di wiki ↗</a></p>
          <ul class="flist" data-list>${rowsHtml(x.list)}</ul></details>`).join("")}
      </div>`;
    setTimeout(() => {
      const root = $(".foto"); if (!root) return;
      const apply = mode => {
        root.dataset.mode = mode;
        root.querySelectorAll(".fchip").forEach(b => b.classList.toggle("on", b.dataset.mode === mode));
      };
      root.querySelectorAll(".fchip").forEach(b => b.onclick = () => apply(b.dataset.mode));
      root.querySelectorAll("[data-jump]").forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({ behavior: "smooth" }); });
      apply("miss");
    });
    return `
      <section class="section center"><div class="wrap">
        <p class="eyebrow">Ceklist</p>
        <h1 class="h1">Status foto.</h1>
        <p class="lead">Foto yang sudah kamu taruh di folder <code>img</code> dan yang masih kurang. Paling gampang: simpan foto skin/item dengan nama apa saja (misalnya "Saber Codename Storm.jpg") ke folder <code>img/_masuk</code>, nanti <code>cek-foto.py</code> yang menyortir dan mengganti namanya.</p>
      </div></section>
      <section class="foto"><div class="wrap">
        <div class="fbars">${bar("Hero", heroRows, "f-hero")}${bar("Item", itemRows, "f-item")}${bar("Skin", skinAll, "f-skin")}</div>
        <div class="chips fchips"><button class="chip fchip" data-mode="miss">Belum ada</button><button class="chip fchip" data-mode="ok">Sudah ada</button><button class="chip fchip" data-mode="all">Semua</button></div>
        ${block("f-hero", "Foto hero", "img/heroes/", heroRows)}
        ${block("f-item", "Foto item", "img/items/", itemRows)}
        ${skinBlock}
        <p class="fine" style="margin-top:32px">Format boleh .png, .jpg atau .webp. Nama file yang salah ketik (huruf besar, spasi, &amp;) dirapikan otomatis oleh <code>cek-foto.py</code>.</p>
      </div></section>`;
  }

  /* ---------- Router ---------- */
  function route() {
    /* Format link: #heroes, #heroes-mage, #hero-miya, #patch, … (tanpa "/" supaya aman di hosting mana pun) */
    const raw = decodeURIComponent(location.hash.slice(1));
    const cut = raw.indexOf("-");
    let html, key = (cut < 0 ? raw : raw.slice(0, cut)) || "home";
    const rest = cut < 0 ? "" : raw.slice(cut + 1);
    const parts = [key, rest];
    const params = new URLSearchParams();
    if (key === "heroes" && rest) params.set("role", ROLES.find(r => r.toLowerCase() === rest) || "Semua");
    if (key === "heroes") html = heroes(params);
    else if (key === "hero") html = heroDetail(parts[1]);
    else if (key === "patch") html = patch();
    else if (key === "meta") { location.replace("#patch-rekomendasi"); return; }
    else if (key === "turnamen") html = turnamen();
    else if (key === "skin") html = skinPage();
    else if (key === "achievement") html = achievementPage();
    else if (key === "item") html = itemPage();
    else if (key === "foto") html = fotoPage();
    else { html = home(); key = "home"; }
    app.innerHTML = html;
    document.title = key === "hero" && bySlug[parts[1]] ? `${bySlug[parts[1]].name} — Mobile Legends: Bang Bang` : "Mobile Legends: Bang Bang";
    document.querySelectorAll(".nav-links a").forEach(a => a.classList.toggle("active", a.dataset.route === key || (key === "hero" && a.dataset.route === "heroes")));
    window.scrollTo(0, 0);
    /* geser menu atas supaya halaman aktif kelihatan (HP/iPad) */
    const act = document.querySelector(".nav-links a.active"), bar = document.querySelector(".nav-links");
    if (act && bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = act.offsetLeft - (bar.clientWidth - act.offsetWidth) / 2;
    observe();
    tickCountdown();
    if (key === "patch" && rest === "rekomendasi") setTimeout(() => { const el = document.getElementById("rekomendasi"); if (el) el.scrollIntoView(); }, 50);
  }

  /* Reveal on scroll */
  let io;
  function observe() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  }

  /* Countdown */
  function tickCountdown() {
    document.querySelectorAll("[data-countdown]").forEach(el => {
      const d = Math.ceil((new Date(el.dataset.countdown + "T00:00:00") - new Date()) / 864e5);
      el.textContent = d > 0 ? `Grand Final dalam ${d} hari` : d === 0 ? "Grand Final hari ini" : "Sudah selesai";
    });
  }

  /* ---------- Search overlay (tombol / atau Ctrl+K) ---------- */
  const ov = $("#searchOverlay"), inp = $("#searchInput"), res = $("#searchResults");
  let sel = 0, hits = [];
  const openSearch = () => { ov.hidden = false; inp.value = ""; renderSearch(); setTimeout(() => inp.focus(), 10); };
  const closeSearch = () => { ov.hidden = true; };
  function renderSearch() {
    const q = inp.value.trim().toLowerCase();
    hits = (q ? HEROES.filter(h => h.name.toLowerCase().includes(q) || h.roles.join(" ").toLowerCase().includes(q)) : HEROES).slice(0, 8);
    sel = 0;
    res.innerHTML = hits.map((h, i) => `<div class="sr ${i === 0 ? "on" : ""}" data-s="${h.slug}"><div class="av" style="--g:${h.grad}">${icon(h.roles[0], 18, 1.8)}</div><div>${h.name}<small>${h.roles.join(" · ")} — ${h.lanes.join(" / ")}</small></div></div>`).join("");
    res.querySelectorAll(".sr").forEach(r => r.onclick = () => { location.hash = "#hero-" + r.dataset.s; closeSearch(); });
  }
  $("#navSearch").onclick = openSearch;
  ov.onclick = e => { if (e.target === ov) closeSearch(); };
  inp.oninput = renderSearch;
  inp.onkeydown = e => {
    const rows = res.querySelectorAll(".sr");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
      rows.forEach((r, i) => r.classList.toggle("on", i === sel));
    } else if (e.key === "Enter" && hits[sel]) { location.hash = "#hero-" + hits[sel].slug; closeSearch(); }
    else if (e.key === "Escape") closeSearch();
  };
  document.addEventListener("keydown", e => {
    if ((e.key === "/" || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) && ov.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  /* ---------- Menu HP/tablet ---------- */
  const nav = $("#nav"), menuBtn = $("#menuBtn");
  const setMenu = open => {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  };
  menuBtn.onclick = () => setMenu(!nav.classList.contains("open"));
  nav.querySelectorAll(".nav-links a, .brand").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width: 1001px)").addEventListener("change", e => e.matches && setMenu(false));

  window.addEventListener("hashchange", () => { setMenu(false); route(); });
  route();
})();
