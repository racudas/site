/* Affichage du site — pas besoin de modifier ce fichier. */
(function () {
  const BASE = document.body.dataset.base || "";
  const PAGE = document.body.dataset.page || "accueil";
  const COULEURS = ["#c8ff2e", "#ff5ca8", "#7a5cff", "#2ee6c8", "#ffb02e"];
  const LABELS = { peinture: "Peinture", sculpture: "Sculpture", installation: "Installation" };

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Petite créature générée quand il n'y a pas encore de photo
  function creature(i) {
    const c = COULEURS[i % COULEURS.length];
    const c2 = COULEURS[(i + 2) % COULEURS.length];
    const n = 2 + (i % 3);
    let yeux = "";
    for (let k = 0; k < n; k++) {
      const x = 100 + (k - (n - 1) / 2) * 34;
      const y = 110 + (k % 2) * 14;
      yeux += `<ellipse cx="${x}" cy="${y}" rx="13" ry="16" fill="#f4f2ea"/><circle class="pupille" cx="${x}" cy="${y + 3}" r="6" fill="#141317"/>`;
    }
    return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" class="creature" aria-hidden="true">
      <rect width="200" height="200" fill="${c2}" opacity=".18"/>
      <path d="M40 190 C30 120 55 60 100 58 C150 56 172 120 160 190 Z" fill="${c}"/>
      <path d="M40 190 C30 120 55 60 100 58 C150 56 172 120 160 190 Z" fill="url(#poils)" opacity=".25"/>
      ${yeux}
      <path d="M82 152 Q100 160 118 152" stroke="#141317" stroke-width="3" fill="none" stroke-linecap="round"/>
      <defs><pattern id="poils" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8 L4 0" stroke="#141317" stroke-width="1"/></pattern></defs>
    </svg>`;
  }

  function visuel(o, i) {
    return o.image
      ? `<img src="${BASE}${esc(o.image)}" alt="${esc(o.titre)}" loading="lazy">`
      : creature(i);
  }

  function carte(o, i) {
    const num = String(i + 1).padStart(3, "0");
    return `<button class="fiche" data-i="${i}" data-cat="${esc(o.categorie)}" style="--accent:${COULEURS[i % COULEURS.length]}">
      <span class="fiche-num">N° ${num}</span>
      <span class="fiche-visuel">${visuel(o, i)}</span>
      <span class="fiche-texte">
        <span class="fiche-cat">${esc(LABELS[o.categorie] || o.categorie)}${o.annee ? " — " + esc(o.annee) : ""}</span>
        <span class="fiche-titre">${esc(o.titre)}</span>
        ${o.serie ? `<span class="fiche-serie">série ${esc(o.serie)}</span>` : ""}
      </span>
    </button>`;
  }

  // Remplit les textes communs
  document.querySelectorAll("[data-info]").forEach((el) => {
    const v = el.dataset.info.split(".").reduce((a, k) => (a ? a[k] : ""), INFOS);
    if (v) el.textContent = v;
  });
  const mail = $("#lien-mail");
  if (mail) { mail.href = "mailto:" + INFOS.email; mail.textContent = INFOS.email; }
  const insta = $("#lien-insta");
  if (insta) { if (INFOS.instagram) insta.href = INFOS.instagram; else insta.remove(); }
  const an = $("#annee"); if (an) an.textContent = new Date().getFullYear();

  // Grille d'œuvres
  const grille = $("#grille");
  const liste = OEUVRES.map((o, i) => ({ o, i })).filter(({ o }) => PAGE !== "expo" || o.expo);
  if (grille) grille.innerHTML = liste.map(({ o, i }) => carte(o, i)).join("");

  // Filtres
  document.querySelectorAll(".filtre").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".filtre").forEach((x) => x.classList.remove("actif"));
      b.classList.add("actif");
      const f = b.dataset.f;
      grille.querySelectorAll(".fiche").forEach((c) => (c.hidden = f !== "tout" && c.dataset.cat !== f));
    })
  );

  // Visionneuse
  const vis = $("#visionneuse");
  function ouvrir(i) {
    const o = OEUVRES[i];
    $(".vis-image", vis).innerHTML = visuel(o, i);
    $(".vis-texte", vis).innerHTML = `
      <p class="fiche-cat">${esc(LABELS[o.categorie] || o.categorie)}${o.annee ? " — " + esc(o.annee) : ""}</p>
      <h3>${esc(o.titre)}</h3>
      ${o.serie ? `<p class="fiche-serie">série ${esc(o.serie)}</p>` : ""}
      <p class="vis-tech">${esc(o.technique)}</p>
      <p>${esc(o.description)}</p>`;
    vis.showModal();
  }
  if (grille && vis) {
    grille.addEventListener("click", (e) => { const f = e.target.closest(".fiche"); if (f) ouvrir(+f.dataset.i); });
    vis.addEventListener("click", (e) => { if (e.target === vis || e.target.closest(".vis-fermer")) vis.close(); });
  }

  // Les yeux suivent le curseur (un peu inquiétant, c'est voulu)
  document.addEventListener("pointermove", (e) => {
    document.querySelectorAll(".pupille").forEach((p) => {
      const r = p.ownerSVGElement.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 300));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 300));
      p.setAttribute("transform", `translate(${dx * 5} ${dy * 5})`);
    });
  });
})();
