/* Logika aplikace. Obsah (texty, fotky, polohy) se mění v souboru stanoviste.js. */
(function () {
  "use strict";

  const rezimUprav = new URLSearchParams(location.search).has("upravy");
  /* Verze z index.html (?v=…). Přidává se i k fotkám, aby prohlížeč neukazoval staré. */
  const verze = new URL(document.currentScript.src).search;
  const $ = (id) => document.getElementById(id);

  const escapuj = (t) =>
    String(t ?? "").replace(/[&<>"']/g, (z) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]));

  const barva = (s) => (KATEGORIE[s.kategorie] || { barva: "#555" }).barva;
  const formatuj = (ll) => `[${ll.lat.toFixed(5)}, ${ll.lng.toFixed(5)}]`;

  /* ---------- hlavička a úvod ---------- */
  $("nazev").textContent = STEZKA.nazev;
  $("podnadpis").textContent = STEZKA.podnadpis;
  $("uvod-text").textContent = STEZKA.uvitani;
  $("uvod-zacit").addEventListener("click", () => ($("uvod").hidden = true));
  $("tlacitko-info").addEventListener("click", () => ($("uvod").hidden = false));

  /* ---------- mapa ---------- */
  const mapa = L.map("mapa", { zoomControl: false });
  L.control.zoom({ position: "topleft" }).addTo(mapa);
  /* Mapové podklady ČÚZK (oficiální mapy ČR, otevřená data, zdarma). */
  const podklady = {
    mapa: L.tileLayer("https://ags.cuzk.gov.cz/arcgis1/rest/services/ZTM_WM/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 20,
      attribution: 'Základní topografická mapa © <a href="https://cuzk.gov.cz">ČÚZK</a>',
    }),
    letecka: L.tileLayer("https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO_WM/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 20,
      attribution: 'Ortofoto © <a href="https://cuzk.gov.cz">ČÚZK</a>',
    }),
  };
  let aktivniPodklad = podklady.mapa.addTo(mapa);

  /* Záloha: když se mapa ČÚZK nenačte (výpadek, blokovaná síť),
     přepne se na OpenStreetMap, aby děti vždycky viděly mapu. */
  const zalozni = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">přispěvatelé OpenStreetMap</a>',
  });
  let nacteno = 0, chyby = 0;
  podklady.mapa.on("tileload", () => nacteno++);
  podklady.mapa.on("tileerror", () => {
    chyby++;
    if (chyby >= 4 && nacteno === 0 && aktivniPodklad === podklady.mapa) {
      mapa.removeLayer(podklady.mapa);
      podklady.mapa = zalozni;
      aktivniPodklad = zalozni.addTo(mapa);
    }
  });

  /* přepínač Mapa / Letecká */
  const prepinacMapy = L.control({ position: "topright" });
  prepinacMapy.onAdd = () => {
    const div = L.DomUtil.create("div", "prepinac-mapy");
    div.innerHTML = `
      <button data-podklad="mapa" aria-pressed="true">🗺️ Mapa</button>
      <button data-podklad="letecka" aria-pressed="false">🛰️ Letecká</button>`;
    L.DomEvent.disableClickPropagation(div);
    div.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        mapa.removeLayer(aktivniPodklad);
        aktivniPodklad = podklady[b.dataset.podklad].addTo(mapa);
        div.querySelectorAll("button").forEach((x) =>
          x.setAttribute("aria-pressed", String(x === b)));
      }));
    return div;
  };
  prepinacMapy.addTo(mapa);

  const bodyTrasy = TRASA.length ? TRASA : STANOVISTE.map((s) => s.poloha);
  L.polyline(bodyTrasy, { color: "#e0a800", weight: 5, opacity: 0.9, dashArray: "10 8" }).addTo(mapa);

  const znacky = STANOVISTE.map((s, i) => {
    const znacka = L.marker(s.poloha, {
      icon: L.divIcon({
        className: "kolecko-obal",
        html: `<div class="kolecko" style="background:${barva(s)}">${escapuj(s.cislo)}</div>`,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      }),
      title: `${s.cislo}. ${s.nazev}`,
      keyboard: true,
      draggable: rezimUprav,
    }).addTo(mapa);

    znacka.on("click", () => otevri(i));
    if (rezimUprav) {
      znacka.on("dragend", () => ukazSouradnice(znacka.getLatLng(), `Nová poloha stanoviště ${s.cislo}`));
    }
    return znacka;
  });

  mapa.fitBounds(L.latLngBounds(bodyTrasy), { padding: [40, 40] });

  /* ---------- panel se stanovištěm ---------- */
  let aktualni = -1;

  function htmlFotky(foto) {
    if (!foto || !foto.soubor) {
      return `<div class="chybi">Fotka zatím chybí${foto && foto.popisek ? ":<br>" + escapuj(foto.popisek) : ""}</div>`;
    }
    return `<img src="${escapuj(foto.soubor + verze)}" alt="${escapuj(foto.popisek)}" loading="lazy">
            <figcaption>${escapuj(foto.popisek)}</figcaption>`;
  }

  /* ---------- kvíz ---------- */
  const vyreseno = new Set();

  function htmlKvizu(s) {
    if (!s.kviz) return "";
    const pismena = ["A", "B", "C", "D"];
    return `
      <div class="kviz">
        <strong>❓ Kvíz</strong>
        <p>${escapuj(s.kviz.otazka)}</p>
        ${s.kviz.odpovedi.map((o, j) =>
          `<button class="odpoved" data-j="${j}">${pismena[j]}) ${escapuj(o)}</button>`).join("")}
        <p class="kviz-vysledek" aria-live="polite"></p>
      </div>`;
  }

  function pripojKviz(s, i) {
    if (!s.kviz) return;
    const tlacitka = document.querySelectorAll(".odpoved");
    const vysledek = document.querySelector(".kviz-vysledek");
    const oznacSpravne = () => {
      tlacitka.forEach((b) => (b.disabled = true));
      tlacitka[s.kviz.spravne].classList.add("spravne");
      vysledek.textContent = "Správně! 🎉";
    };
    if (vyreseno.has(i)) oznacSpravne();
    tlacitka.forEach((b) =>
      b.addEventListener("click", () => {
        if (Number(b.dataset.j) === s.kviz.spravne) {
          vyreseno.add(i);
          oznacSpravne();
          const el = znacky[i].getElement();
          if (el) el.querySelector(".kolecko").classList.add("hotovo");
        } else {
          b.classList.add("spatne");
          b.disabled = true;
          vysledek.textContent = "To není ono, zkus to znovu.";
        }
      }));
  }

  function otevri(i) {
    const s = STANOVISTE[i];
    aktualni = i;

    znacky.forEach((z, j) => {
      const el = z.getElement() && z.getElement().querySelector(".kolecko");
      if (el) el.classList.toggle("aktivni", j === i);
    });

    $("panel-obsah").innerHTML = `
      <h2><span class="cislo" style="background:${barva(s)}">${escapuj(s.cislo)}</span>${escapuj(s.nazev)}</h2>
      <p class="kde">${s.tabule ? `Tabule č. ${escapuj(s.tabule)} · ` : ""}${escapuj(s.kde)}</p>
      <div class="prepinac" role="group" aria-label="Vyber fotku">
        <button data-foto="driv" aria-pressed="true">Dřív</button>
        <button data-foto="dnes" aria-pressed="false">Dnes</button>
      </div>
      <figure class="foto" id="foto" style="margin:0"></figure>
      <p class="text">${escapuj(s.text)}</p>
      <div class="ukol"><strong>✏️ Úkol</strong>${escapuj(s.ukol)}</div>
      ${htmlKvizu(s)}
      <div class="navigace">
        <button id="predchozi" ${i === 0 ? "disabled" : ""}>← Předchozí</button>
        <button id="dalsi" ${i === STANOVISTE.length - 1 ? "disabled" : ""}>Další →</button>
      </div>`;

    const ukazFoto = (ktera) => {
      const figura = $("foto");
      figura.innerHTML = htmlFotky(ktera === "driv" ? s.fotoDriv : s.fotoDnes);
      const img = figura.querySelector("img");
      if (img) {
        img.addEventListener("error", () => {
          const f = ktera === "driv" ? s.fotoDriv : s.fotoDnes;
          figura.innerHTML = htmlFotky({ popisek: f.popisek });
        });
      }
      document.querySelectorAll(".prepinac button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.foto === ktera)));
    };
    document.querySelectorAll(".prepinac button").forEach((b) =>
      b.addEventListener("click", () => ukazFoto(b.dataset.foto)));
    ukazFoto("driv");
    pripojKviz(s, i);

    $("predchozi").addEventListener("click", () => otevri(i - 1));
    $("dalsi").addEventListener("click", () => otevri(i + 1));

    const panel = $("panel");
    panel.hidden = false;
    panel.scrollTop = 0;
    vycentruj(s.poloha);
  }

  /* Posune mapu tak, aby kolečko nebylo schované pod panelem. */
  function vycentruj(poloha) {
    const zoom = Math.max(mapa.getZoom(), 16);
    const panel = $("panel");
    const naSirku = window.innerWidth >= 800;
    const bod = mapa.project(poloha, zoom);
    if (naSirku) bod.x += panel.offsetWidth / 2;
    else bod.y += panel.offsetHeight / 2;
    mapa.flyTo(mapa.unproject(bod, zoom), zoom, { duration: 0.6 });
  }

  function zavri() {
    $("panel").hidden = true;
    aktualni = -1;
    document.querySelectorAll(".kolecko.aktivni").forEach((el) => el.classList.remove("aktivni"));
  }
  $("panel-zavrit").addEventListener("click", zavri);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") zavri();
    if (aktualni < 0) return;
    if (e.key === "ArrowRight" && aktualni < STANOVISTE.length - 1) otevri(aktualni + 1);
    if (e.key === "ArrowLeft" && aktualni > 0) otevri(aktualni - 1);
  });

  /* ---------- Kde jsem? ---------- */
  let mojePoloha = null;
  let sledujiPolohu = false;
  $("tlacitko-poloha").addEventListener("click", () => {
    if (mojePoloha) mapa.flyTo(mojePoloha.getLatLng(), 17);
    if (!sledujiPolohu) {
      sledujiPolohu = true;
      mapa.locate({ watch: true, enableHighAccuracy: true });
    }
  });
  mapa.on("locationfound", (e) => {
    const prvni = !mojePoloha;
    if (prvni) {
      mojePoloha = L.circleMarker(e.latlng, {
        radius: 10, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1,
      }).addTo(mapa).bindTooltip("Tady stojíš");
      mapa.flyTo(e.latlng, 17);
    } else {
      mojePoloha.setLatLng(e.latlng);
    }
  });
  mapa.on("locationerror", () => {
    sledujiPolohu = false;
    alert("Polohu se nepodařilo zjistit. Zkontroluj, jestli má prohlížeč povolené určování polohy.");
  });

  /* ---------- režim úprav (adresa končí ?upravy) ---------- */
  function ukazSouradnice(latlng, nadpis) {
    const text = formatuj(latlng);
    const obsah = document.createElement("div");
    obsah.className = "souradnice";
    obsah.innerHTML = `<strong>${escapuj(nadpis)}</strong><br>poloha: ${text}<br>`;
    const tlacitko = document.createElement("button");
    tlacitko.textContent = "Kopírovat";
    tlacitko.addEventListener("click", () => {
      navigator.clipboard?.writeText(text).then(() => (tlacitko.textContent = "Zkopírováno ✓"));
    });
    obsah.appendChild(tlacitko);
    L.popup().setLatLng(latlng).setContent(obsah).openOn(mapa);
  }

  if (rezimUprav) {
    $("upravy-pruh").hidden = false;
    document.body.classList.add("upravy");
    $("uvod").hidden = true;
    mapa.on("click", (e) => ukazSouradnice(e.latlng, "Kliknuté místo"));
  }

  /* ---------- přímý odkaz na stanoviště: adresa končí #5 ---------- */
  function otevriZAdresy() {
    const cislo = Number(location.hash.slice(1));
    const i = STANOVISTE.findIndex((s) => s.cislo === cislo);
    if (i >= 0) {
      $("uvod").hidden = true;
      otevri(i);
    }
  }
  window.addEventListener("hashchange", otevriZAdresy);
  otevriZAdresy();
})();
