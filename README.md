# MLBB Fan Site

A fan-made guide to **Mobile Legends: Bang Bang**, designed and built end to end by [Jevon Davinsen](https://jevondavinsen.framer.website). Still in progress.

**Live site:** [mlbb-fansite.vercel.app](https://mlbb-fansite.vercel.app)

![The patch page of the MLBB fan site](docs/screenshot-patch.png)

## What's inside

- **Heroes** – all 134 heroes, each with a build, emblem and lane based on community match statistics. Search finds any hero instantly.
- **Patch** – buffs and nerfs from the latest patch.
- **Tournaments** – upcoming matches with a countdown.
- **Skins, items and achievements** – each with its own page.

## How it's built

- Plain **HTML, CSS and JavaScript**, no framework: a single-page app with hash routes (`#heroes`, `#hero-<name>`, `#patch` …).
- One adaptive layout for phone, tablet and desktop.
- Data lives in small hand-updated files in [`data/`](data) (heroes, builds, items, skins, news, achievements).
- `cek-foto.py` checks newly added photos and maps them to heroes and skins before each deploy.
- Deployed on **Vercel**.

```
index.html   page shell
app.js       router and page rendering
styles.css   layout and theme
data/        hero, build, item, skin, news and achievement data
```

## Note on images

Game art (hero, skin and item images) belongs to Moonton and is **not included** in this repository. The live site shows them; a local copy without the `img/` folder runs with missing pictures.

Some heroes include a fan-made 3D model, credited to its maker on the site.

---

Unofficial fan site, not affiliated with or endorsed by Moonton.
