/* Fonctionnement du site — pas besoin de modifier ce fichier. */
{
  const BASE = document.body.dataset.base || "";
  const EXPO = document.body.dataset.page === "expo";
  const LISTE = EXPO ? OEUVRES.filter((o) => o.expo) : OEUVRES;
  const FOND_INFO = "#ece8df";
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const video = (f) => /\.(mp4|webm|mov)$/i.test(f);
  // Langue : FR par défaut, EN si le téléphone/ordinateur est réglé en une autre langue
  let LANG = "fr";
  try { LANG = localStorage.getItem("langue") || ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en"); } catch (e) {}
  const T = {
    fr: { info: "Info", expo: "Expo", tout: "Tout le travail", desc: "Description", fermer: "Fermer la description", avenir: "Description à venir.", encours: "Exposition en cours", touchez: "↓ Touchez une case pour voir une œuvre.", infos: "Informations", exposition: "Exposition", autre: "EN", autreNom: "English" },
    en: { info: "Info", expo: "Expo", tout: "All work", desc: "Description", fermer: "Close description", avenir: "Description coming soon.", encours: "Current exhibition", touchez: "↓ Tap a square to see a work.", infos: "Information", exposition: "Exhibition", autre: "FR", autreNom: "Français" }
  };
  const t = (k) => T[LANG][k];
  const c = (obj, k) => (LANG === "en" && obj[k + "_en"]) || obj[k];   // champ traduit, sinon français
  const GLOBE = `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></g></svg>`;
  function textesFixes() {
    document.documentElement.lang = LANG;
    document.querySelectorAll("[data-i]").forEach((el) => { el.textContent = t(el.dataset.i); });
    const b = $("#langue");
    b.innerHTML = GLOBE + "<span>" + t("autre") + "</span>";
    b.setAttribute("aria-label", t("autreNom"));
    const c0 = $('.case[data-id=""]'); if (c0) c0.setAttribute("aria-label", EXPO ? t("exposition") : t("infos"));
  }
  const CUBE = `<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 5 34 13 20 21 6 13Z"/><path d="M6 13v15l14 8V21"/><path d="M34 13v15l-14 8"/></g></svg>`;

  // Texte foncé ou clair selon la couleur du fond
  function couleurs(hex) {
    if (INFOS.fondCouleur === false) hex = FOND_INFO;
    const n = parseInt((hex || FOND_INFO).replace("#", ""), 16);
    const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    const L = .2126 * r + .7152 * g + .0722 * b;
    document.documentElement.style.setProperty("--bg", hex || FOND_INFO);
    document.documentElement.style.setProperty("--ink", L > .28 ? "#15120f" : "#f3efe6");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", hex || FOND_INFO);
  }

  // Couleur automatique : la couleur dominante de l'œuvre (si "couleur" est vide)
  const cache = {};
  function couleurAuto(o) {
    if (cache[o.id]) return Promise.resolve(cache[o.id]);
    return new Promise((ok) => {
      const im = new Image();
      im.onload = () => {
        try {
          const c = document.createElement("canvas"); c.width = c.height = 48;
          const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0, 48, 48);
          const d = x.getImageData(0, 0, 48, 48).data, bacs = {};
          for (let k = 0; k < d.length; k += 4) {
            const [h, s, l] = hsl(d[k], d[k + 1], d[k + 2]);
            if (s < .2 || l > .88 || l < .1) continue;           // ignore murs blancs, sols gris, ombres
            const b = Math.round(h / 30) % 12, p = s * (1 - Math.abs(l - .5));
            (bacs[b] ||= { p: 0, r: 0, g: 0, v: 0 });
            bacs[b].p += p; bacs[b].r += d[k] * p; bacs[b].g += d[k + 1] * p; bacs[b].v += d[k + 2] * p;
          }
          const m = Object.values(bacs).sort((a, b) => b.p - a.p)[0];
          if (!m) return ok(cache[o.id] = "#8a8580");
          let [h, s, l] = hsl(m.r / m.p, m.g / m.p, m.v / m.p);
          s = Math.min(Math.max(s, .3), .6); l = Math.min(Math.max(l, .32), .66);   // une teinte de fond douce
          ok(cache[o.id] = hex(h, s, l));
        } catch (e) { ok("#8a8580"); }
      };
      im.onerror = () => ok("#8a8580");
      im.src = BASE + (o.mini || o.image || o.images[0]);
    });
  }
  function hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dd = mx - mn;
    if (!dd) return [0, 0, l];
    const s = dd / (1 - Math.abs(2 * l - 1));
    const h = mx === r ? ((g - b) / dd + 6) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
    return [h * 60, s, l];
  }
  function hex(h, s, l) {
    const f = (n) => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); };
    return "#" + f(0) + f(8) + f(4);
  }

  // Barre d'inventaire
  const cases = $("#cases");
  cases.innerHTML =
    `<button class="case" data-id="" aria-label="${EXPO ? "Exposition" : "Informations"}">${CUBE}</button>` +
    LISTE.map((o) => `<button class="case" data-id="${esc(o.id)}" aria-label="${esc(o.titre)}" title="${esc(o.titre)}"><img src="${BASE}${esc(o.mini || o.image || o.images[0])}" alt="" loading="lazy"></button>`).join("");
  cases.addEventListener("click", (e) => { const c = e.target.closest(".case"); if (c) location.hash = c.dataset.id ? c.dataset.id : (EXPO ? "" : "info"); });

  let courant = -1, ouvert = false;

  // Un texte = "un paragraphe" ou ["paragraphe 1", "paragraphe 2", ...]
  function paragraphes(x) {
    const liste = (Array.isArray(x) ? x : [x]).filter(Boolean);
    return liste.map((p) => `<p>${esc(p)}</p>`).join("");
  }

  function vueOeuvre(i) {
    const o = LISTE[i];
    const f = o.image || (o.images && o.images[0]);
    const meta = [o.annee, c(o, "technique"), o.dimensions].filter(Boolean).map(esc).join(", ");
    const media = video(f)
      ? `<video src="${BASE}${esc(f)}" autoplay muted loop playsinline></video>`
      : `<img src="${BASE}${esc(f)}" alt="${esc(o.titre)}">`;
    $("#zone").innerHTML = `<section class="scene">
      <div class="cartel">
        <h1>${esc(o.titre)}</h1>
        ${meta ? `<p class="meta">${meta}</p>` : ""}
        <button class="plus" data-t>${ouvert ? t("fermer") : t("desc")}</button>
      </div>
      <div class="oeuvre"><div class="cadre${ouvert ? " ouvert" : ""}" role="button" tabindex="0" aria-label="Afficher la description">${media}
        <div class="desc"><div>
          <span class="desc-fermer">${t("fermer")} ✕</span>
          <h2>${esc(o.titre)}</h2>
          ${meta ? `<p class="meta">${meta}</p>` : ""}
          ${paragraphes(c(o, "texte")) || `<p>${t("avenir")}</p>`}
        </div></div>
      </div></div>
    </section>`;
    if (o.couleur) couleurs(o.couleur);
    else couleurAuto(o).then((c) => { if (LISTE[courant] === o) couleurs(c); });
    document.title = o.titre + " — " + INFOS.nom;
    const basculer = () => { ouvert = !ouvert; $(".cadre").classList.toggle("ouvert", ouvert); $("[data-t]").textContent = ouvert ? t("fermer") : t("desc"); };
    $(".cadre").addEventListener("click", basculer);
    $(".cadre").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); basculer(); } });
    $("[data-t]").addEventListener("click", basculer);
    $("#position").textContent = String(i + 1).padStart(2, "0") + " / " + String(LISTE.length).padStart(2, "0");
  }

  function vueInfo() {
    const liens = [
      INFOS.email && ["Email", "mailto:" + INFOS.email, INFOS.email],
      INFOS.instagram && ["Instagram", INFOS.instagram, INFOS.instagram.replace(/^https?:\/\/(www\.)?/, "")],
      INFOS.cv && ["CV", BASE + INFOS.cv, "PDF"],
      INFOS.dossier && ["Dossier", BASE + INFOS.dossier, "PDF"]
    ].filter(Boolean);
    const lst = `<ul class="liens">${liens.map(([a, h, b]) => `<li><a href="${esc(h)}"${h.startsWith("mailto") ? "" : ' target="_blank" rel="noopener"'}><span>${a}</span><span>${esc(b)}</span></a></li>`).join("")}</ul>`;
    $("#zone").innerHTML = EXPO
      ? `<section class="info"><div class="grille">
          <div><p><span class="panneau">${t("encours")}</span></p><h1>${esc(c(INFOS.expo, "titre"))}</h1></div>
          <div class="bio"><p>${esc(c(INFOS.expo, "dates"))} — ${esc(INFOS.expo.lieu)}</p><p>${esc(c(INFOS.expo, "texte"))}</p>
          <p style="font-family:var(--mono);font-size:14px">${t("touchez")}</p>${lst}</div>
        </div></section>`
      : `<section class="info"><div class="grille">
          <h1>${esc(INFOS.nom)}</h1>
          <div class="bio">${(LANG === "en" && INFOS.bio_en && INFOS.bio_en.length ? INFOS.bio_en : INFOS.bio).map((p) => `<p>${esc(p)}</p>`).join("")}${lst}</div>
        </div></section>`;
    couleurs(FOND_INFO);
    document.title = EXPO ? c(INFOS.expo, "titre") + " — " + INFOS.nom : "Info — " + INFOS.nom;
    $("#position").textContent = "";
  }

  function afficher() {
    const h = decodeURIComponent(location.hash.slice(1));
    let i = LISTE.findIndex((o) => o.id === h);
    if (i !== courant) ouvert = false;
    if (h === "info" || (EXPO && i < 0)) { courant = -1; vueInfo(); }
    else { if (i < 0) i = 0; courant = i; vueOeuvre(i); }
    document.querySelectorAll(".case").forEach((c) => {
      const on = courant < 0 ? c.dataset.id === "" : c.dataset.id === LISTE[courant].id;
      c.classList.toggle("actif", on);
      if (on) c.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("actif", a.dataset.nav === "info" && courant < 0));
  }

  function aller(d) {
    const n = LISTE.length;
    const i = courant < 0 ? (d > 0 ? 0 : n - 1) : courant + d;
    location.hash = i < 0 || i >= n ? (EXPO ? "" : "info") : LISTE[i].id;
  }
  document.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") aller(1); if (e.key === "ArrowLeft") aller(-1); });
  let x0 = null;
  document.addEventListener("touchstart", (e) => { if (!e.target.closest(".inventaire")) x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) aller(dx < 0 ? 1 : -1); });

  $("#langue").addEventListener("click", () => {
    LANG = LANG === "fr" ? "en" : "fr";
    try { localStorage.setItem("langue", LANG); } catch (e) {}
    textesFixes(); afficher();
  });

  window.addEventListener("hashchange", afficher);
  textesFixes();
  afficher();
}
