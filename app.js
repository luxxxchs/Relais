//--------------------------------------------------------
// LANGUAGE SYSTEM
//--------------------------------------------------------
const uiTexts = {
  de: { 
    brandTitle: "Geschichtskarte Wien & Korneuburg",
    brandSubtitle: "Zwischenkriegszeit • Zweiter Weltkrieg • Demokratie",
    searchPlaceholder: "Ort oder Stichwort suchen...",
    btnShowAll: "Alle Orte anzeigen",
    panelHeadline: "Ort auswählen",
    panelText1: "Klicke auf eine Pinnadel oder nutze die Suche.",
    panelText2: "Rechts erscheinen historische Informationen.",
    galleryTitle: "Bildergalerie",
    galleryText: "Alle Orte auf einen Blick.",
    footerLeft: "Projekt RELAIS",
    footerRight: "Historische Karte"
  },
en: {
    brandTitle: "History Map Vienna & Korneuburg",
    brandSubtitle: "Interwar Period • WWII • Democracy",
    searchPlaceholder: "Search for a place…",
    btnShowAll: "Show all places",
    panelHeadline: "Select a place",
    panelText1: "Click a map pin or use the search.",
    panelText2: "Historical information appears on the right.",
    galleryTitle: "Image Gallery",
    galleryText: "All places at a glance.",
    footerLeft: "Project RELAIS",
    footerRight: "Historical Map"
  },

  fr: {
    brandTitle: "Carte historique Vienne & Korneuburg",
    brandSubtitle: "Entre-deux-guerres • Seconde Guerre mondiale • Démocratie",
    searchPlaceholder: "Rechercher un lieu…",
    btnShowAll: "Afficher tous les lieux",
    panelHeadline: "Choisir un lieu",
    panelText1: "Cliquez sur une épingle ou utilisez la recherche.",
    panelText2: "Les informations historiques apparaissent à droite.",
    galleryTitle: "Galerie d’images",
    galleryText: "Tous les lieux en un coup d’œil.",
    footerLeft: "Projet RELAIS",
    footerRight: "Carte historique"
  }
};


let currentLanguage = "de";

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = uiTexts[currentLanguage][key];
  });

  const search = document.getElementById("search-input");
  search.placeholder = uiTexts[currentLanguage].searchPlaceholder;
}

applyTranslations();

//--------------------------------------------------------
// MAP
//--------------------------------------------------------
const map = L.map("map").setView([48.30, 16.35], 11);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 })
  .addTo(map);

const redIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function showAllPlaces() {
  const bounds = L.latLngBounds(window.PLACES.map(p => p.coords));
  map.fitBounds(bounds, { padding: [40, 40] });
}

showAllPlaces();

//--------------------------------------------------------
// MARKERS
//--------------------------------------------------------
window.PLACES.forEach(place => {
  const marker = L.marker(place.coords, { icon: redIcon }).addTo(map);
  marker.on("click", () => openPlace(place));
});

//--------------------------------------------------------
// INFO PANEL
//--------------------------------------------------------
function openPlace(place) {
  const t = window["TEXTS_" + currentLanguage.toUpperCase()][place.id];

  const panel = document.getElementById("info-panel");
  panel.innerHTML = `
    <img src="${place.images[0]}">
    ${place.images[1] ? `<img src="${place.images[1]}">` : ""}
    <h2>${t.name}</h2>
    <div class="place-period">${t.period}</div>
    <p>${t.meta}</p>
    <p>${t.text}</p>
  `;
}

//--------------------------------------------------------
// SEARCH
//--------------------------------------------------------
const searchInput = document.getElementById("search-input");
const resultsList = document.getElementById("results-list");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase();
  resultsList.innerHTML = "";

  if (!q) {
    resultsList.style.display = "none";
    return;
  }

  const matches = window.PLACES.filter(p => {
    const t = window["TEXTS_" + currentLanguage.toUpperCase()][p.id];
    return t.name.toLowerCase().includes(q) ||
           t.meta.toLowerCase().includes(q) ||
           t.text.toLowerCase().includes(q);
  });

  matches.forEach(place => {
    const t = window["TEXTS_" + currentLanguage.toUpperCase()][place.id];

    const item = document.createElement("div");
    item.className = "result-item";
    item.textContent = t.name;
    item.onclick = () => {
      openPlace(place);
      map.setView(place.coords, 16, { animate: true });
      resultsList.style.display = "none";
      searchInput.value = "";
    };

    resultsList.appendChild(item);
  });

  resultsList.style.display = "block";
});

//--------------------------------------------------------
// BUTTONS
//--------------------------------------------------------
document.getElementById("show-all-btn").onclick = showAllPlaces;

document.getElementById("gallery-btn").onclick = () => {
  document.getElementById("gallery-section").style.display = "block";
  document.getElementById("gallery-section").scrollIntoView({ behavior: "smooth" });
};

//--------------------------------------------------------
