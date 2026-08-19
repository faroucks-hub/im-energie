const PROJECT_CASES = [
  {
    title: "UPS industriel 500 kVA pour installation critique",
    sector: "Industrie",
    country: "Projet international",
    year: "2025",
    specs: "500 kVA · 3 × 400 VAC · 12 pulses",
    image: "content/projets/images/projet-ups-industriel-phare.webp?v=550",
    images: [
      "content/projets/images/projet-ups-industriel-phare.webp?v=550",
      "content/projets/images/projet-ups-industriel-phare-vue-01.webp?v=550",
      "content/projets/images/projet-ups-industriel-phare-vue-02.webp?v=553",
      "content/projets/images/projet-ups-industriel-phare-vue-03.webp?v=551",
      "content/projets/images/projet-ups-industriel-phare-vue-04.webp?v=551"
    ],
    role: "IM Energie a analysé les exigences, identifié le partenaire industriel adapté, vérifié la cohérence de la configuration proposée et assuré l'interface technique entre le client et les équipes de production. Notre accompagnement a également couvert le suivi de fabrication, la coordination documentaire et la préparation de l'expédition.",
    context: "Le projet nécessitait un UPS industriel de forte puissance capable de sécuriser une installation critique alimentée en triphasé 400 V, tout en répondant à des contraintes précises de conversion, d'isolement, de protection et de supervision.",
    need: "Définir une architecture robuste de 500 kVA, compatible avec un réseau 3 × 400 V – 50 Hz, un bus continu de 480 V DC et une batterie constituée de 40 blocs VRLA de 12 V, puis sélectionner un partenaire capable de la réaliser dans le délai attendu.",
    solution: "L'architecture retenue associe un redresseur commandé à thyristors 12 pulses, un transformateur d'entrée et un transformateur d'isolement en sortie. Le chargeur de 60 A intègre la compensation en température et le test batterie. La supervision centralise les mesures et les alarmes sur un écran tactile en français et en anglais, avec interfaces dédiées aux contacts auxiliaires et à l'arrêt d'urgence EPO.",
    coordination: "IM Energie a facilité la mise en relation avec le partenaire sélectionné, clarifié les exigences du client, contrôlé la conformité de la proposition et suivi les étapes de production. Les échanges techniques et documentaires ont été coordonnés jusqu'à la préparation de l'équipement pour son expédition.",
    result: "Le partenaire industriel a réalisé l'UPS en 16 semaines. Le projet a été conduit sur une base technique maîtrisée, avec une configuration conforme aux exigences communiquées et un suivi continu entre le client, IM Energie et les équipes de production.",
    scope: "Sélection du partenaire · Supervision technique · Suivi de production"
  },
  {
    title: "Système redresseur modulaire 110 VDC",
    sector: "Industrie / Utilities",
    country: "Confidentiel",
    year: "2026",
    specs: "320 A installés · 280 A en N+1 · 110 VDC",
    image: "content/projets/images/projet-ups-modulaire-principal.webp?v=550",
    images: [
      "content/projets/images/projet-ups-modulaire-principal.webp?v=550",
      "content/projets/images/projet-ups-modulaire-vue-01.webp?v=550",
      "content/projets/images/projet-ups-modulaire-vue-02.webp?v=550"
    ],
    role: "IM Energie a clarifié l'architecture, identifié le partenaire industriel approprié et vérifié la cohérence entre la capacité des redresseurs, la réserve N+1, les protections, la supervision et le système batterie. Notre accompagnement a également couvert la coordination technique et documentaire ainsi que le suivi de production.",
    context: "L'installation nécessitait une alimentation auxiliaire 110 VDC à forte disponibilité, associant conversion AC/DC modulaire, distribution protégée, supervision centralisée et stockage stationnaire.",
    need: "Définir un système capable de fournir 280 A avec un module indisponible, tout en conservant une capacité totale installée de 320 A, et intégrer les fonctions nécessaires à la protection du bus continu, de la batterie et des charges critiques.",
    solution: "La solution reçoit une alimentation triphasée 400 VAC et intègre huit modules redresseurs Alpha de 40 A en configuration 7+1. Sept modules garantissent 280 A en régime N+1, tandis que les huit modules portent la capacité installée à 320 A. Le contrôleur HP à écran tactile centralise la surveillance. Les protections individuelles des modules, les disjoncteurs batterie et sortie, le LVD batterie, le shunt, les parafoudres AC/DC et le relais de défaut à la terre sécurisent l'exploitation. Un dispositif de chute de tension 250 A à deux niveaux protège les charges pendant les phases de charge batterie. L'ensemble est intégré dans une armoire IP54 équipée d'un chauffage, d'un éclairage intérieur et de deux prises auxiliaires monophasées.",
    coordination: "IM Energie a assuré l'interface entre le client et le partenaire sélectionné, contrôlé la prise en compte des exigences de modularité, de protection et de supervision, puis suivi les étapes de réalisation jusqu'à la préparation de l'équipement pour son expédition.",
    result: "Le projet a abouti à un système DC complet et maintenable, associant modules remplaçables à chaud, réserve N+1, supervision locale et transmission des mesures en 0–10 V et 4–20 mA. La réserve d'énergie repose sur 55 cellules Sunlight 2 V de type 12 OPzV 1500, montées horizontalement dans des enveloppes retardatrices de flamme, avec rack protégé par peinture époxy-polyester, isolateurs en caoutchouc et boîte à fusibles batterie.",
    scope: "Architecture modulaire · Supervision · Système batterie"
  },
  {
    title: "Lot de redresseurs industriels 110/125 VDC",
    sector: "Industrie / Utilities",
    country: "Confidentiel",
    year: "2026",
    specs: "12 unités · 110/125 VDC · jusqu'à 100 A",
    image: "content/projets/images/projet-stockage-batteries-principal.webp?v=550",
    images: [
      "content/projets/images/projet-stockage-batteries-principal.webp?v=550",
      "content/projets/images/projet-stockage-batteries-vue-01.webp?v=550"
    ],
    role: "IM Energie a structuré les exigences des deux configurations, identifié le partenaire industriel adapté et vérifié la cohérence des tensions, capacités, protections, interfaces de communication et contraintes d'installation. Notre accompagnement a également couvert la coordination documentaire et le suivi de production.",
    context: "Le projet regroupait deux familles de redresseurs destinées à alimenter des circuits auxiliaires continus : dix unités compactes 110 VDC et deux systèmes redresseurs-chargeurs 125 VDC conçus pour fonctionner à 3 200 m d'altitude.",
    need: "Fournir un ensemble homogène de douze équipements couvrant des besoins de 15 A et 100 A, tout en intégrant la supervision distante, les protections AC/DC, la gestion batterie et les contraintes thermiques d'un site en altitude.",
    solution: "Le premier lot comprend dix redresseurs industriels de type SD3110-15 alimentés en triphasé 415 VAC et délivrant 110 VDC / 15 A, avec communication RS485. Le second lot comprend deux redresseurs-chargeurs 125 VDC / 100 A alimentés en triphasé 380 VAC. Leur architecture à thyristors 6 pulses intègre un transformateur d'isolement, les protections d'entrée, de sortie, de charge et de batterie, ainsi qu'une ventilation naturelle adaptée à l'exploitation industrielle.",
    coordination: "IM Energie a assuré l'interface technique avec le partenaire, suivi l'intégration du MODBUS RS485, des huit relais d'alarme, de l'adaptateur IEC 61850 et de l'écran tactile avec liaison RJ45. La conformité des fonctions de compensation en température, de détection des défauts à la terre et de mesure locale a également été contrôlée.",
    result: "Le projet a abouti à un lot de redresseurs adapté à deux niveaux de puissance. Les systèmes 125 VDC intègrent un dispositif de chute de tension de 3,5 V, des parafoudres, un chauffage d'armoire, un thermostat, un éclairage intérieur et une instrumentation analogique indépendante pour les mesures AC, DC, charge et batterie. Leur capacité nominale de 100 A est spécifiée pour le fonctionnement à 3 200 m d'altitude.",
    scope: "Multi-équipements · Communication · Exploitation en altitude"
  },
  {
    title: "Tableau de distribution 24 VDC – 1 000 A",
    sector: "Industrie",
    country: "Confidentiel",
    year: "2026",
    specs: "1 000 A · 24 VDC · Distribution DC",
    image: "content/projets/images/projet-alimentation-dc-principal.webp?v=550",
    images: [
      "content/projets/images/projet-alimentation-dc-principal.webp?v=550",
      "content/projets/images/projet-alimentation-dc-vue-00.webp?v=551",
      "content/projets/images/projet-alimentation-dc-vue-01.webp?v=551",
      "content/projets/images/projet-alimentation-dc-vue-02.webp?v=550",
      "content/projets/images/projet-alimentation-dc-vue-03.webp?v=550"
    ],
    role: "IM Energie a clarifié l'architecture demandée, identifié le partenaire industriel adapté et vérifié la cohérence de la configuration proposée. Notre accompagnement a couvert le suivi de fabrication, la coordination documentaire et la préparation de l'expédition.",
    context: "L'installation nécessitait un tableau de distribution 24 VDC capable de centraliser, protéger et distribuer une intensité élevée entre les redresseurs, la batterie et le départ principal.",
    need: "Concevoir une distribution 24 VDC sur jeu de barres de 1 000 A, intégrant un redresseur principal, un redresseur de secours, un circuit batterie, un couplage manuel et un départ de puissance, avec une signalisation claire pour l'exploitation.",
    solution: "La solution est organisée dans deux armoires IP43 RAL 7035. Elle intègre un couplage manuel et des protections batterie et départ calibrés à 800 A, ainsi que deux arrivées redresseurs protégées à 630 A. Le redresseur de secours dispose d'une commande motorisée intégrée à un circuit de contrôle par contacteurs. Les contacts auxiliaires, les voyants ON/OFF, la surveillance de tension DC haute et basse et le bouton de test permettent de contrôler directement l'état du système. Un chauffage anticondensation et un éclairage intérieur facilitent l'exploitation et la maintenance.",
    coordination: "IM Energie a assuré l'interface technique entre le client et le partenaire sélectionné, contrôlé la prise en compte des exigences électriques et fonctionnelles, puis suivi les étapes de production jusqu'à la préparation de l'équipement pour son expédition.",
    result: "Le partenaire industriel a réalisé le tableau en 14 semaines. Le projet a abouti à une distribution DC de forte intensité structurée autour de sources principales et de secours, avec des protections, des commandes et une signalisation adaptées aux besoins d'exploitation.",
    scope: "Sélection du partenaire · Supervision technique · Suivi de production"
  }
];

let activeProjectCaseIndex = -1;
let activeProjectImageIndex = 0;

function projectCaseImages(){
  const project = PROJECT_CASES[activeProjectCaseIndex];
  return project ? (project.images || [project.image]) : [];
}

function setProjectCaseImage(index){
  const images = projectCaseImages();
  if(!images.length) return;
  activeProjectImageIndex = (index + images.length) % images.length;
  const img = document.getElementById("projectCaseGalleryImage");
  const counter = document.getElementById("projectCaseGalleryCounter");
  if(img) img.src = images[activeProjectImageIndex];
  if(counter) counter.textContent = `${activeProjectImageIndex + 1} / ${images.length}`;
  document.querySelectorAll(".ime-project-gallery-dot").forEach(function(dot, dotIndex){
    dot.classList.toggle("active", dotIndex === activeProjectImageIndex);
    dot.setAttribute("aria-current", dotIndex === activeProjectImageIndex ? "true" : "false");
  });
}

function stepProjectCaseImage(direction){
  setProjectCaseImage(activeProjectImageIndex + direction);
}

function bindProjectCaseSwipe(){
  const gallery = document.querySelector("[data-project-case-gallery]");
  if(!gallery) return;
  let startX = null;
  gallery.addEventListener("touchstart", function(event){
    startX = event.touches && event.touches[0] ? event.touches[0].clientX : null;
  }, {passive:true});
  gallery.addEventListener("touchend", function(event){
    if(startX === null || !event.changedTouches || !event.changedTouches[0]) return;
    const distance = event.changedTouches[0].clientX - startX;
    startX = null;
    if(Math.abs(distance) < 45) return;
    stepProjectCaseImage(distance < 0 ? 1 : -1);
  }, {passive:true});
}

function openProjectCase(index){
  const p = PROJECT_CASES[index];
  if(!p) return;
  const modal = document.getElementById("projectCaseModal");
  const content = document.getElementById("projectCaseContent");
  if(!modal || !content) return;
  activeProjectCaseIndex = index;
  activeProjectImageIndex = 0;
  const galleryImages = p.images || [p.image];
  const quoteUrl = "contact.html?project=" + encodeURIComponent(p.title) + "&request=project#contact-form";
  content.innerHTML = `
    <article class="ime-project-article">
      <header class="ime-project-article-hero" data-project-case-gallery>
        <img id="projectCaseGalleryImage" src="${galleryImages[0]}" alt="${p.title}">
        <div class="ime-project-article-overlay"></div>
        <div class="ime-project-gallery-controls" aria-label="Galerie des images de référence">
          <button type="button" onclick="stepProjectCaseImage(-1)" aria-label="Image précédente">←</button>
          <span id="projectCaseGalleryCounter">1 / ${galleryImages.length}</span>
          <button type="button" onclick="stepProjectCaseImage(1)" aria-label="Image suivante">→</button>
        </div>
        <div class="ime-project-gallery-dots">
          ${galleryImages.map(function(_, imageIndex){ return `<button type="button" class="ime-project-gallery-dot${imageIndex === 0 ? " active" : ""}" onclick="setProjectCaseImage(${imageIndex})" aria-label="Afficher l’image ${imageIndex + 1}" aria-current="${imageIndex === 0 ? "true" : "false"}"></button>`; }).join("")}
        </div>
        <div class="ime-project-article-heading">
          <span>Cas de projet accompagné</span>
          <h2 id="projectCaseTitle">${p.title}</h2>
          <p>${p.scope}</p>
        </div>
      </header>
      <div class="ime-project-article-body">
        <dl class="ime-project-facts">
          <div><dt>Secteur</dt><dd>${p.sector}</dd></div>
          <div><dt>Pays</dt><dd>${p.country || "—"}</dd></div>
          <div><dt>Année</dt><dd>${p.year || "—"}</dd></div>
        </dl>
        <div class="ime-proj-specs-strip">
          ${p.specs.split("·").map(s => `<span>${s.trim()}</span>`).join("")}
        </div>
        <section class="ime-project-section">
          <span class="ime-project-section-number">01</span>
          <div><h3>Contexte du projet</h3><p>${p.context}</p></div>
        </section>
        <section class="ime-project-section">
          <span class="ime-project-section-number">02</span>
          <div><h3>Besoin identifié</h3><p>${p.need}</p></div>
        </section>
        <section class="ime-project-role">
          <span>Rôle d’IM Energie</span>
          <h3>Facilitation et coordination technico-commerciale</h3>
          <p>${p.role}</p>
        </section>
        <section class="ime-project-section">
          <span class="ime-project-section-number">03</span>
          <div><h3>Solution retenue</h3><p>${p.solution}</p></div>
        </section>
        <section class="ime-project-section">
          <span class="ime-project-section-number">04</span>
          <div><h3>Coordination du projet</h3><p>${p.coordination}</p></div>
        </section>
        <section class="ime-project-section">
          <span class="ime-project-section-number">05</span>
          <div><h3>Résultat de l’accompagnement</h3><p>${p.result}</p></div>
        </section>
        <aside class="ime-project-disclaimer">
          <strong>Positionnement d’IM Energie</strong>
          <p>IM Energie intervient comme facilitateur et coordinateur technico-commercial. La conception détaillée, la fabrication, les essais et les garanties des équipements relèvent du fabricant partenaire et des intervenants contractuellement désignés.</p>
        </aside>
        <div class="ime-proj-actions">
          <button class="ime-proj-btn primary" type="button" onclick="closeProjectCase();setTimeout(function(){window.location.href='${quoteUrl}';},120);">
            Discuter d'un projet similaire
          </button>
        </div>
      </div>
    </article>`;
  modal.removeAttribute("hidden");
  document.body.classList.add("modal-open", "project-modal-open");
  bindProjectCaseSwipe();
  const modalWindow = modal.querySelector(".v44-project-modal-window");
  if(modalWindow) {
    modalWindow.scrollTop = 0;
    modalWindow.focus();
  }
}

function closeProjectCase(){
  const modal = document.getElementById("projectCaseModal");
  if(modal) modal.setAttribute("hidden", "");
  document.body.classList.remove("modal-open", "project-modal-open");
}

document.addEventListener("keydown", function(e){
  if(e.key === "Escape") {
    closeProjectCase();
    closeProductModalSafe();
  }
  if(!document.getElementById("projectCaseModal")?.hasAttribute("hidden")) {
    if(e.key === "ArrowLeft") stepProjectCaseImage(-1);
    if(e.key === "ArrowRight") stepProjectCaseImage(1);
  }
});

try{
  window.PROJECT_CASES = PROJECT_CASES;
  window.setProjectCaseImage = setProjectCaseImage;
  window.stepProjectCaseImage = stepProjectCaseImage;
}catch(e){}

function closeProductModalSafe(){
  if(typeof closeProductModal === "function") closeProductModal();
}

document.addEventListener("DOMContentLoaded", function(){
  var projectCase = new URLSearchParams(window.location.search).get("case");
  if(projectCase !== null && /^\d+$/.test(projectCase)){
    window.setTimeout(function(){ openProjectCase(Number(projectCase)); }, 120);
  }
});
