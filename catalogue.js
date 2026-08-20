const IME_CATEGORY_CONTENT = {
  all: {
    titleHtml: "Des solutions électriques industrielles, pensées pour la <em>performance durable.</em>",
    title: "Des solutions électriques industrielles, pensées pour la performance durable.",
    intro: "Parcourez notre sélection d’équipements haute performance conçus pour garantir la fiabilité, la sécurité et la continuité de vos opérations."
  },
  ups: {
    title: "UPS Systems",
    intro: "UPS industriels, rack, tower et modulaires pour continuité d’alimentation AC. Les systèmes industriels sont configurables par projet; les modèles standards sont prédéfinis pour les applications commerciales et IT."
  },
  rectifier: {
    title: "Rectifier Systems",
    intro: "Redresseurs industriels, modulaires et rack pour alimentation DC critique, charge batterie et distribution DC dans les sous-stations, utilities, telecom et infrastructures industrielles."
  },
  inverter: {
    title: "Inverter Systems",
    intro: "Onduleurs DC/AC industriels destinés aux charges AC critiques alimentées depuis des réseaux DC ou batteries stationnaires."
  },
  fc: {
    title: "Frequency Converters",
    intro: "Convertisseurs de fréquence statiques pour adaptation 50/60Hz, installations industrielles, applications marine, défense, test bench et infrastructures spéciales."
  },
  transfer: {
    title: "Transfer Systems",
    intro: "Static Transfer Switch et systèmes de transfert pour assurer le basculement rapide entre sources d’alimentation critiques."
  },
  avr: {
    title: "Voltage Regulation",
    intro: "Régulateurs de tension industriels pour stabiliser l’alimentation des équipements sensibles dans les environnements à réseau instable."
  },
  dcdc: {
    title: "DC Systems",
    intro: "Convertisseurs DC-DC pour adaptation de tensions continues et intégration dans les systèmes de contrôle, batteries, telecom et infrastructures critiques."
  },
  ev: {
    title: "EV Charging",
    intro: "Chargeurs AC et DC pour infrastructures de recharge, sites commerciaux, flottes et projets industriels de mobilité électrique."
  },
  hfups: { title: "High Frequency UPS", intro: "UPS haute fréquence online double conversion pour applications IT, commerciales, data center et infrastructures critiques." },
  bess: { title: "Solar & Energy Storage", intro: "Solutions de stockage résidentiel, systèmes hybrides et gestion intelligente de l’énergie solaire." },
  solar: { title: "Solar Inverters", intro: "Onduleurs solaires off-grid et hybrides pour autonomie énergétique, backup et intégration photovoltaïque." }
};
function updateCatalogueIntro(category){
  const content = IME_CATEGORY_CONTENT[category] || IME_CATEGORY_CONTENT.all;
  const title = document.getElementById("activeCategory");
  const intro = document.getElementById("categoryIntro");
  if(title){
    if(content.titleHtml){
      title.innerHTML = content.titleHtml;
    }else{
      title.textContent = content.title;
    }
  }
  if(intro) intro.textContent = content.intro;
}
const IME_PRODUCTS = [
  {
    "reference": "PLI33010",
    "name": "Industrial UPS",
    "series": "PLI Series",
    "commercialSeries": "PLI Series",
    "category": "ups",
    "segment": "industrial",
    "productType": "Industrial UPS",
    "family": "Industrial Power Systems",
    "phase": "1Ph / 3Ph",
    "power": "10 kVA – 800 kVA",
    "input": "AC 1Ph/3Ph",
    "output": "AC 1Ph/3Ph",
    "battery": "VRLA · Ni-Cd · Lithium",
    "application": "Utilities, Oil & Gas, Data center, Industrial",
    "keywords": "industrial ups critical infrastructure double conversion PLI",
    "image": "content/catalogue/images/produits/industrial-ups/industrial-ups-01.webp",
    "productImages": [
      "content/catalogue/images/produits/industrial-ups/industrial-ups-01.webp",
      "content/catalogue/images/produits/industrial-ups/industrial-ups-02.webp",
      "content/catalogue/images/produits/industrial-ups/industrial-ups-03.webp",
      "content/catalogue/images/produits/industrial-ups/industrial-ups-04.webp"
    ],
    "customizable": true,
    "desc": "Reliable AC power protection for critical industrial infrastructure.",
    "options": "Autonomy, bypass, redundancy, IP rating, batteries, communication",
    "datasheetFr": "content/catalogue/documents/pli-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/pli-series-en.pdf",
    "isNew": false
  },
  {
    "reference": "SD3024-30",
    "name": "Rectifier Systems",
    "series": "SD Series",
    "commercialSeries": "SD Series",
    "category": "rectifier",
    "segment": "industrial",
    "productType": "Industrial Rectifier / Battery Charger",
    "family": "DC Power Systems",
    "phase": "AC/DC",
    "power": "24V · 48V · 110V · 220V / 20–500A",
    "input": "AC 1Ph/3Ph",
    "output": "DC regulated",
    "battery": "VRLA · Ni-Cd · Lead-acid",
    "application": "Utilities, Substations, Oil & Gas, Industrial",
    "keywords": "rectifier battery charger dc system SD 110vdc 220vdc",
    "image": "content/catalogue/images/produits/rectifier-systems/rectifier-01.webp",
    "productImages": [
      "content/catalogue/images/produits/rectifier-systems/rectifier-01.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-02.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-03.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-04.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-05.webp"
    ],
    "customizable": true,
    "desc": "Stable DC power supply and battery charging for critical systems.",
    "options": "Float/boost, DC distribution, alarms, redundancy, monitoring",
    "datasheetFr": "content/catalogue/documents/sd-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/sd-series-en.pdf",
    "isNew": false
  },
  {
    "reference": "INVERTA33012",
    "name": "Industrial Inverters",
    "series": "INVERTA Series",
    "commercialSeries": "INVERTA Series",
    "category": "inverter",
    "segment": "industrial",
    "productType": "Industrial Inverter",
    "family": "DC Power Systems",
    "phase": "DC/AC",
    "power": "1 kVA – 500 kVA",
    "input": "DC battery / DC bus",
    "output": "AC 1Ph/3Ph",
    "battery": "External DC source",
    "application": "Utilities, Telecom, Industrial, Oil & Gas",
    "keywords": "industrial inverter dc ac INVERTA critical loads",
    "image": "content/catalogue/images/produits/industrial-inverters/inverter-01.webp",
    "productImages": [
      "content/catalogue/images/produits/industrial-inverters/inverter-01.webp",
      "content/catalogue/images/produits/industrial-inverters/inverter-02.webp",
      "content/catalogue/images/produits/industrial-inverters/inverter-03.webp"
    ],
    "customizable": true,
    "desc": "DC/AC industrial inverter for critical AC loads supplied from DC systems.",
    "options": "DC voltage, frequency, bypass, isolation, communication",
    "datasheetFr": "content/catalogue/documents/inverta-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/inverta-series-en.pdf",
    "isNew": false
  },
  {
    "reference": "FC33013",
    "name": "Frequency Converters",
    "series": "FC Series",
    "commercialSeries": "FC Series",
    "category": "fc",
    "segment": "industrial",
    "productType": "Frequency Converter",
    "family": "Industrial Power Systems",
    "phase": "3Ph",
    "power": "10 kVA – 500 kVA",
    "input": "50Hz / 60Hz",
    "output": "50Hz / 60Hz",
    "battery": "N/A",
    "application": "Marine, Defense, Industrial, Test bench",
    "keywords": "frequency converter static converter 50hz 60hz FC",
    "image": "content/catalogue/images/produits/frequency-converters/frequency-converter-01.webp",
    "productImages": [
      "content/catalogue/images/produits/frequency-converters/frequency-converter-01.webp",
      "content/catalogue/images/produits/frequency-converters/frequency-converter-02.webp",
      "content/catalogue/images/produits/frequency-converters/frequency-converter-03.webp",
      "content/catalogue/images/produits/frequency-converters/frequency-converter-04.webp"
    ],
    "customizable": true,
    "desc": "Static frequency conversion for special industrial applications.",
    "options": "Frequency, voltage, isolation, cooling, enclosure",
    "datasheetFr": "content/catalogue/documents/fc-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/fc-series-en.pdf",
    "isNew": false
  },
  {
    "reference": "STS3100",
    "name": "Static Transfer Switch",
    "series": "STS Series",
    "commercialSeries": "STS Series",
    "category": "transfer",
    "segment": "industrial",
    "productType": "Static Transfer Switch",
    "family": "Industrial Power Systems",
    "phase": "1Ph / 3Ph",
    "power": "10 kVA – 400 kVA",
    "input": "Source A / Source B",
    "output": "Critical load",
    "battery": "N/A",
    "application": "Data center, Utilities, Industrial, Hospitals",
    "keywords": "sts static transfer switch transfer critical load",
    "image": "content/catalogue/images/produits/sts-ats/sts_01.webp",
    "productImages": [
      "content/catalogue/images/produits/sts-ats/sts_01.webp",
      "content/catalogue/images/produits/sts-ats/sts_02.webp",
      "content/catalogue/images/produits/sts-ats/sts_03.webp",
      "content/catalogue/images/produits/sts-ats/sts_04.webp",
      "content/catalogue/images/produits/sts-ats/sts_05.webp"
    ],
    "customizable": true,
    "desc": "Fast source transfer for sensitive and critical loads.",
    "options": "Current, voltage, bypass, monitoring, synchronization",
    "datasheetFr": "content/catalogue/documents/sts-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/sts-series-en.pdf",
    "isNew": false
  },
  {
    "reference": "OVR33015",
    "name": "Voltage Regulators",
    "series": "SVR / OVR Series",
    "commercialSeries": "SVR / OVR Series",
    "category": "avr",
    "segment": "industrial",
    "productType": "Voltage Regulator",
    "family": "Industrial Power Systems",
    "phase": "1Ph / 3Ph",
    "power": "1 kVA – 3000 kVA",
    "input": "AC variable",
    "output": "AC regulated",
    "battery": "N/A",
    "application": "Industrial, Utilities, Commercial, Infrastructure",
    "keywords": "voltage regulator avr stabilizer servo static SVR OVR",
    "image": "content/catalogue/images/produits/voltage-regulators/voltage-01.webp",
    "productImages": [
      "content/catalogue/images/produits/voltage-regulators/voltage-01.webp",
      "content/catalogue/images/produits/voltage-regulators/voltage.webp"
    ],
    "customizable": true,
    "desc": "Voltage regulation for unstable electrical networks and sensitive equipment.",
    "options": "Servo/static, input range, precision, protection, bypass",
    "datasheetFr": "",
    "datasheetEn": "content/catalogue/documents/svr-ovr-series-en.pdf",
    "isNew": false
  },
  {
    "reference": "DC Conv_33016",
    "name": "DC-DC Converters",
    "series": "DC Converter Series",
    "commercialSeries": "DC Converter Series",
    "category": "dcdc",
    "segment": "industrial",
    "productType": "DC-DC Converter",
    "family": "DC Power Systems",
    "phase": "DC/DC",
    "power": "1 kW – 100 kW",
    "input": "24V · 48V · 110V · 220VDC",
    "output": "24V · 48V · 110V · 220VDC",
    "battery": "DC source",
    "application": "Telecom, Utilities, Industrial, Battery systems",
    "keywords": "dc dc converter dcdc 48v 110v 220v",
    "image": "content/catalogue/images/produits/rectifier-systems/rectifier-01.webp",
    "productImages": [
      "content/catalogue/images/produits/rectifier-systems/rectifier-01.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-02.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-03.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-04.webp",
      "content/catalogue/images/produits/rectifier-systems/rectifier-05.webp"
    ],
    "customizable": true,
    "desc": "DC-DC voltage adaptation for battery and critical DC infrastructures.",
    "options": "Isolation, voltage, redundancy, protection, rack/cabinet mounting",
    "datasheetFr": "",
    "datasheetEn": "",
    "isNew": false
  },
  {
    "reference": "SDM33017",
    "name": "Modular UPS",
    "series": "SDM Series",
    "commercialSeries": "SDM Series",
    "category": "ups",
    "segment": "industrial",
    "productType": "Modular UPS",
    "family": "Industrial Power Systems",
    "phase": "3Ph",
    "power": "25 kW – 600 kW scalable",
    "input": "AC 3Ph",
    "output": "AC 3Ph",
    "battery": "VRLA · Lithium",
    "application": "Data center, Utilities, Industrial, Commercial",
    "keywords": "modular ups scalable SDM power modules",
    "image": "content/catalogue/images/produits/modular-systems/modular-ups-01.webp",
    "productImages": [
      "content/catalogue/images/produits/modular-systems/modular-ups-01.webp",
      "content/catalogue/images/produits/modular-systems/modular-ups-02.webp",
      "content/catalogue/images/produits/modular-systems/modular-ups-03.webp",
      "content/catalogue/images/produits/modular-systems/modular-ups-04.webp",
      "content/catalogue/images/produits/modular-systems/modular-ups-05.webp"
    ],
    "customizable": true,
    "desc": "Scalable modular architecture for high-availability power systems.",
    "options": "Hot-swap modules, N+1, monitoring, bypass, distribution",
    "datasheetFr": "",
    "datasheetEn": "",
    "isNew": false
  },
  {
    "reference": "Rack33018",
    "name": "Rack UPS",
    "series": "Rack Series",
    "commercialSeries": "Rack Series",
    "category": "ups",
    "segment": "standard",
    "productType": "Rack UPS",
    "family": "Industrial Power Systems",
    "phase": "1Ph / 3Ph",
    "power": "1 kVA – 40 kVA",
    "input": "AC 1Ph/3Ph",
    "output": "AC 1Ph/3Ph",
    "battery": "Internal / external battery pack",
    "application": "Data center, Telecom, Commercial, IT",
    "keywords": "rack ups standard online ups Rack Series",
    "image": "content/catalogue/images/produits/rack-systems/rack-sts-01.webp",
    "productImages": [
      "content/catalogue/images/produits/rack-systems/rack-sts-01.webp",
      "content/catalogue/images/produits/rack-systems/rack-sts-02.webp",
      "content/catalogue/images/produits/rack-systems/rack-sts-03.webp",
      "content/catalogue/images/produits/rack-systems/rack-sts-04.webp"
    ],
    "customizable": false,
    "desc": "Rack-mounted UPS systems for IT, telecom and commercial environments.",
    "options": "Autonomy, SNMP, rack kit, external battery options",
    "datasheetFr": "",
    "datasheetEn": "",
    "isNew": false
  },
  {
    "reference": "DTL33015",
    "name": "Single Phase UPS",
    "series": "DTL Series",
    "commercialSeries": "DTL Series",
    "category": "hfups",
    "segment": "standard",
    "productType": "High Frequency UPS",
    "family": "High Frequency UPS",
    "phase": "1Ph / 3Ph",
    "power": "3 kVA – 10 kVA",
    "input": "AC 1Ph/3Ph",
    "output": "AC 1Ph/3Ph",
    "battery": "Internal / external battery pack",
    "application": "IT, Commercial, Office, Light Industrial",
    "keywords": "DTL online UPS single phase three phase standard ups",
    "image": "content/catalogue/images/produits/dtl-series/dst-1.webp",
    "productImages": [
      "content/catalogue/images/produits/dtl-series/dst-1.webp",
      "content/catalogue/images/produits/dtl-series/dst-2.webp",
      "content/catalogue/images/produits/dtl-series/dst-3.webp",
      "content/catalogue/images/produits/dtl-series/dtl-4.webp",
      "content/catalogue/images/produits/dtl-series/dtl-5.webp"
    ],
    "customizable": false,
    "desc": "Online double conversion UPS for standard critical power applications.",
    "options": "Online topology, compact design, smart monitoring, battery extension",
    "datasheetFr": "content/catalogue/documents/dtl-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/dtl-series-en.pdf",
    "isNew": true
  },
  {
    "reference": "DTH1105",
    "name": "Three Phase UPS",
    "series": "DTH Series",
    "commercialSeries": "DTH Series",
    "category": "hfups",
    "segment": "standard",
    "productType": "High Frequency UPS",
    "family": "High Frequency UPS",
    "phase": "3Ph",
    "power": "10 kVA – 120 kVA",
    "input": "AC 3Ph",
    "output": "AC 3Ph",
    "battery": "External battery system",
    "application": "Commercial, Data center, Industrial, Infrastructure",
    "keywords": "DTH high frequency UPS three phase online double conversion",
    "image": "content/catalogue/images/produits/dth-series/dth-1.webp?v=5444",
    "productImages": [
      "content/catalogue/images/produits/dth-series/dth-1.webp?v=5444",
      "content/catalogue/images/produits/dth-series/dth-2.webp?v=5444",
      "content/catalogue/images/produits/dth-series/dth-3.webp?v=5444"
    ],
    "customizable": false,
    "desc": "Three-phase high frequency UPS for commercial and infrastructure applications.",
    "options": "High efficiency, online double conversion, monitoring, parallel options",
    "datasheetFr": "content/catalogue/documents/dth11-r-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/dth11-r-series-en.pdf",
    "isNew": true
  },
  {
    "reference": "DTH33020",
    "name": "Industrial High Frequency UPS",
    "series": "DTH33 Series",
    "commercialSeries": "DTH33 Series",
    "category": "hfups",
    "segment": "standard",
    "productType": "High Frequency UPS",
    "family": "High Frequency UPS",
    "phase": "3Ph",
    "power": "10 kVA – 800 kVA",
    "input": "AC 3Ph",
    "output": "AC 3Ph",
    "battery": "External battery system",
    "application": "Data center, Industrial, Infrastructure, Utilities",
    "keywords": "DTH33 high frequency UPS PF 1.0 online double conversion",
    "image": "content/catalogue/images/produits/dth33-series/dth33-01.webp?v=5444",
    "productImages": [
      "content/catalogue/images/produits/dth33-series/dth33-01.webp?v=5444",
      "content/catalogue/images/produits/dth33-series/dth33-02.webp?v=5444",
      "content/catalogue/images/produits/dth33-series/dth33-03.webp?v=5444"
    ],
    "customizable": false,
    "desc": "Industrial high-frequency online UPS for demanding three-phase loads.",
    "options": "PF 1.0, online double conversion, redundancy, scalable power",
    "datasheetFr": "content/catalogue/documents/dth33-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/dth33-series-en.pdf",
    "isNew": true
  },
  {
    "reference": "EHS-3000S",
    "name": "Residential Energy Storage",
    "series": "eLite Pre Series",
    "commercialSeries": "eLite Pre Series",
    "category": "bess",
    "segment": "standard",
    "productType": "Residential ESS",
    "family": "Solar & Energy Storage",
    "phase": "Hybrid",
    "power": "3 kW class / scalable storage",
    "input": "PV / Grid / Battery",
    "output": "AC load / Battery",
    "battery": "LiFePO4",
    "application": "Residential, Backup, Solar hybrid",
    "keywords": "elite pre residential ESS battery storage LiFePO4",
    "image": "content/catalogue/images/produits/elite-pre-series/elite-pre-1.webp?v=5444",
    "productImages": [
      "content/catalogue/images/produits/elite-pre-series/elite-pre-1.webp?v=5444",
      "content/catalogue/images/produits/elite-pre-series/elite-pre-2.webp?v=5446",
      "content/catalogue/images/produits/elite-pre-series/elite-pre-3.webp?v=5444"
    ],
    "customizable": false,
    "desc": "Residential energy storage for backup and smart energy management.",
    "options": "LiFePO4, hybrid ready, smart monitoring, compact residential design",
    "datasheetFr": "content/catalogue/documents/elite-pre-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/elite-pre-series-en.pdf",
    "isNew": true
  },
  {
    "reference": "EHS-3000BH",
    "name": "Hybrid Energy Storage",
    "series": "eLite Pro Series",
    "commercialSeries": "eLite Pro Series",
    "category": "bess",
    "segment": "standard",
    "productType": "Hybrid ESS",
    "family": "Solar & Energy Storage",
    "phase": "Hybrid",
    "power": "3 kW – scalable",
    "input": "PV / Grid / Battery",
    "output": "AC load / Battery",
    "battery": "LiFePO4",
    "application": "Residential, Hybrid solar, Backup, Smart home",
    "keywords": "elite pro hybrid ESS LiFePO4 solar inverter battery",
    "image": "content/catalogue/images/produits/elite-pro-series/elite-pro-1.webp?v=5444",
    "productImages": [
      "content/catalogue/images/produits/elite-pro-series/elite-pro-1.webp?v=5444",
      "content/catalogue/images/produits/elite-pro-series/elite-pro-2.webp?v=5446",
      "content/catalogue/images/produits/elite-pro-series/elite-pro-3.webp?v=5444"
    ],
    "customizable": false,
    "desc": "Advanced hybrid energy storage platform for residential and light commercial projects.",
    "options": "Hybrid inverter ready, LiFePO4, smart EMS, backup operation",
    "datasheetFr": "content/catalogue/documents/elite-pro-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/elite-pro-series-en.pdf",
    "isNew": true
  },
  {
    "reference": "EVS3024H",
    "name": "Advanced Energy Storage",
    "series": "eLite Series",
    "commercialSeries": "eLite Series",
    "category": "bess",
    "segment": "standard",
    "productType": "Energy Storage System",
    "family": "Solar & Energy Storage",
    "phase": "Hybrid",
    "power": "3 kW – scalable",
    "input": "PV / Grid / Battery",
    "output": "AC load / Battery",
    "battery": "LiFePO4",
    "application": "Residential, Solar hybrid, Backup",
    "keywords": "elite series residential ESS LiFePO4 hybrid",
    "image": "content/catalogue/images/produits/elite-series/elite-1.webp?v=5444",
    "productImages": [
      "content/catalogue/images/produits/elite-series/elite-1.webp?v=5444",
      "content/catalogue/images/produits/elite-series/elite-2.webp?v=5444",
      "content/catalogue/images/produits/elite-series/elite-3.webp?v=5446"
    ],
    "customizable": false,
    "desc": "Smart residential ESS designed for solar self-consumption and backup power.",
    "options": "Modular storage, LiFePO4, monitoring, hybrid energy management",
    "datasheetFr": "content/catalogue/documents/elite-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/elite-series-en.pdf",
    "isNew": true
  },
  {
    "reference": "G-Series",
    "name": "Solar Inverters",
    "series": "G Series",
    "commercialSeries": "G Series",
    "category": "solar",
    "segment": "standard",
    "productType": "Off Grid Solar Inverter",
    "family": "Solar & Energy Storage",
    "phase": "1Ph",
    "power": "3 kW – 10 kW",
    "input": "PV / Battery / Grid",
    "output": "AC load",
    "battery": "Lithium / Lead-acid compatible",
    "application": "Residential, Off-grid, Solar backup",
    "keywords": "G Series off grid solar inverter MPPT battery",
    "image": "content/catalogue/images/produits/g-series/g-series-1.webp?v=5444",
    "productImages": [
      "content/catalogue/images/produits/g-series/g-series-1.webp?v=5444",
      "content/catalogue/images/produits/g-series/g-series-2.webp?v=5444"
    ],
    "customizable": false,
    "desc": "Off-grid solar inverter for residential and small commercial solar systems.",
    "options": "MPPT charging, battery compatibility, backup operation, solar priority",
    "datasheetFr": "content/catalogue/documents/g-series-fr.pdf",
    "datasheetEn": "content/catalogue/documents/g-series-en.pdf",
    "isNew": true
  }
];
function getParam(name){return new URLSearchParams(window.location.search).get(name);}
function categoryLabel(cat){
 return {
   all:"Tous les systèmes",
   ups:"UPS Systems",
   rectifier:"Rectifier Systems",
   inverter:"Inverter Systems",
   fc:"Frequency Converters",
   transfer:"Transfer Systems",
   avr:"Voltage Regulation",
   dcdc:"DC Systems",
   ev:"EV Charging",
   hfups:"High Frequency UPS",
   bess:"Solar & Energy Storage",
   solar:"Solar Inverters"
 }[cat]||"Tous les systèmes";
}
function imeProductCategoryDisplay(p){
  return p.productType || categoryLabel(p.category);
}
function imeProductCapacityDisplay(p){
  const series = String(p.series || p.commercialSeries || '').toLowerCase();
  const cat = String(p.category || '').toLowerCase();
  if(series.includes('pli')) return '10 kVA – 800 kVA';
  if(series.includes('sd series')) return '20 A – 500 A · 48 / 110 / 220 VDC';
  if(series.includes('inverta')) return '1 kVA – 500 kVA';
  if(series.includes('fc')) return '10 kVA – 500 kVA';
  if(series.includes('sts')) return '10 kVA – 400 kVA';
  if(series.includes('svr') || series.includes('ovr')) return '1 kVA – 3000 kVA';
  if(series.includes('sdm')) return '25 kW – 600 kW';
  if(series.includes('rack')) return '1 kVA – 40 kVA';
  if(series.includes('dtl')) return '3 kVA – 10 kVA';
  if(series.includes('dth33')) return '10 kVA – 800 kVA';
  if(series.includes('dth')) return '10 kVA – 120 kVA';
  if(series.includes('elite') || cat === 'bess') return p.power || 'Residential ESS';
  if(cat === 'solar') return p.power || '3 kW – 10 kW';
  if(cat === 'hfups') return p.power || 'High Frequency UPS';
  if(cat === 'ev') return p.power || '7 kW – 360 kW';
  if(cat === 'dcdc') return p.power || '1 kW – 100 kW';
  return p.power || '';
}

const IME_TECHNICAL_PROFILES = {
  ups: {
    sld: "content/catalogue/images/sld/industrial-ups-standard.png",
    overview_fr: "La série PLI regroupe des UPS industriels configurables destinés à protéger les charges critiques contre les perturbations du réseau. Les architectures 1:1, 3:1 et 3:3, les tensions, l’autonomie, le bypass, l’isolation et les interfaces sont définis selon les exigences du projet.",
    overview_en: "The PLI series includes configurable industrial UPS systems designed to protect critical loads against mains disturbances. The 1:1, 3:1 and 3:3 architectures, voltages, backup time, bypass, isolation and interfaces are defined according to project requirements.",
    standard_fr: ["Double conversion en ligne", "Bypass statique (STS)", "Contrôle et auto-diagnostic", "Gestion intelligente des batteries", "Protections AC/DC", "Supervision locale"],
    standard_en: ["Online double conversion", "Static bypass (STS)", "Control and self-diagnostics", "Intelligent battery management", "AC/DC protections", "Local monitoring"],
    options_fr: ["Transformateur d’isolement", "Bypass de maintenance", "Redresseur 6 ou 12 impulsions", "Redondance parallèle", "Communication SNMP / Modbus", "Indice IP renforcé"],
    options_en: ["Isolation transformer", "Maintenance bypass", "6- or 12-pulse rectifier", "Parallel redundancy", "SNMP / Modbus communication", "Higher IP protection"],
    summary_fr: [["Configuration","1:1 / 3:1 / 3:3"],["Puissance","Selon série et configuration"],["Tension entrée / sortie","Configurable selon modèle"],["Fréquence","50 / 60 Hz · 400 Hz disponible selon modèle"],["Topologie","Double conversion en ligne"],["Batteries","VRLA / OPzV / OPzS / Ni-Cd / Li-ion selon modèle"],["Bypass","Statique · maintenance disponible"],["Communication","Modbus · SNMP · autres protocoles selon option"]],
    summary_en: [["Configuration","1:1 / 3:1 / 3:3"],["Power","According to series and configuration"],["Input / output voltage","Configurable according to model"],["Frequency","50 / 60 Hz · 400 Hz available depending on model"],["Topology","Online double conversion"],["Batteries","VRLA / OPzV / OPzS / Ni-Cd / Li-ion depending on model"],["Bypass","Static · maintenance bypass available"],["Communication","Modbus · SNMP · other protocols as options"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Rapports d’essais disponibles sur demande", "Certifications spécifiques disponibles selon projet"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Test reports available on request", "Project-specific certifications available"]
  },
  rectifier: {
    sld: "content/catalogue/images/sld/rectifier-standard.png",
    overview_fr: "La série SD regroupe des redresseurs et chargeurs industriels configurables destinés à fournir une alimentation DC stable, à charger des batteries stationnaires et à alimenter les distributions continues des infrastructures critiques.",
    overview_en: "The SD series includes configurable industrial rectifiers and battery chargers designed to provide stable DC power, charge stationary batteries and supply DC distribution systems in critical infrastructure.",
    standard_fr: ["Redressement AC/DC régulé", "Contrôle DSP", "Charge float / boost", "Régulation tension et courant", "Protections AC/DC", "Alarmes et mesures"],
    standard_en: ["Regulated AC/DC rectification", "DSP control", "Float / boost charging", "Voltage and current regulation", "AC/DC protections", "Alarms and measurements"],
    options_fr: ["Transformateur d’isolement", "Redresseur 6 ou 12 impulsions", "Fonctionnement parallèle", "Compensation thermique", "Communication SNMP / IEC 61850", "Indice IP renforcé / LVD"],
    options_en: ["Isolation transformer", "6- or 12-pulse rectifier", "Parallel operation", "Temperature compensation", "SNMP / IEC 61850 communication", "Higher IP protection / LVD"],
    summary_fr: [["Phase entrée","Monophasée / triphasée"],["Tension entrée","Selon modèle et réseau"],["Tension sortie DC","24 à 600 Vdc selon configuration"],["Courant sortie","10 à 5 000 A selon série"],["Régulation tension","Jusqu’à ±1 % selon modèle"],["Régulation courant","Jusqu’à ±2 % selon modèle"],["Technologie","Pont complet 6 / 12 impulsions disponible"],["Communication","Modbus · SNMP · IEC 61850 selon option"]],
    summary_en: [["Input phase","Single-phase / three-phase"],["Input voltage","According to model and mains"],["DC output voltage","24 to 600 Vdc depending on configuration"],["Output current","10 to 5,000 A depending on series"],["Voltage regulation","Up to ±1% depending on model"],["Current regulation","Up to ±2% depending on model"],["Technology","6 / 12-pulse full bridge available"],["Communication","Modbus · SNMP · IEC 61850 as options"]],
    compliance_fr: ["IEC 60146-1 disponible selon configuration", "IEC 61204 disponible selon modèle", "EN 60335-1 disponible selon application", "Certificats et rapports d’essais sur demande"],
    compliance_en: ["IEC 60146-1 available depending on configuration", "IEC 61204 available depending on model", "EN 60335-1 available depending on application", "Certificates and test reports available on request"]
  },
  inverter: {
    sld: "content/catalogue/images/sld/inverter-standard.png",
    overview_fr: "La série INVERTA regroupe des onduleurs industriels DC/AC configurables destinés à alimenter des charges AC critiques depuis un bus DC ou un parc batteries. Les tensions, la puissance, le bypass, l’isolation et la redondance sont adaptés au projet.",
    overview_en: "The INVERTA series includes configurable industrial DC/AC inverters designed to supply critical AC loads from a DC bus or battery bank. Voltages, power, bypass, isolation and redundancy are adapted to the project.",
    standard_fr: ["Conversion DC/AC sinusoïdale", "Contrôle DSP", "Régulation de sortie", "Protections électroniques", "Auto-diagnostic", "Supervision locale"],
    standard_en: ["Sinusoidal DC/AC conversion", "DSP control", "Output regulation", "Electronic protections", "Self-diagnostics", "Local monitoring"],
    options_fr: ["Transformateur de sortie", "Bypass statique", "Bypass de maintenance", "Redondance N+1 / 2×100 %", "Communication SNMP / Modbus", "Indice IP renforcé"],
    options_en: ["Output transformer", "Static bypass", "Maintenance bypass", "N+1 / 2×100% redundancy", "SNMP / Modbus communication", "Higher IP protection"],
    summary_fr: [["Entrée DC","24 à 650 Vdc selon modèle"],["Sortie AC","Monophasée / triphasée"],["Puissance","Selon série et configuration"],["Fréquence sortie","50 / 60 Hz · 400 Hz disponible"],["Régulation tension","Jusqu’à ±1 % statique selon modèle"],["THDv","< 2 % possible selon modèle et charge"],["Transfert bypass","Selon synchronisme et configuration"],["Communication","Modbus · SNMP · IEC 61850 selon option"]],
    summary_en: [["DC input","24 to 650 Vdc depending on model"],["AC output","Single-phase / three-phase"],["Power","According to series and configuration"],["Output frequency","50 / 60 Hz · 400 Hz available"],["Voltage regulation","Up to ±1% static depending on model"],["THDv","< 2% possible depending on model and load"],["Bypass transfer","According to synchronization and configuration"],["Communication","Modbus · SNMP · IEC 61850 as options"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Certifications marines disponibles selon projet", "Rapports d’essais disponibles sur demande"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Marine certifications available depending on project", "Test reports available on request"]
  },
  fc: {
    sld: "content/catalogue/images/sld/frequency-converter-standard.png",
    overview_fr: "La série FC regroupe des convertisseurs statiques de fréquence 1:1, 3:1 et 3:3 destinés à adapter la tension et la fréquence pour les applications industrielles, marines, aéronautiques, militaires et les bancs d’essais.",
    overview_en: "The FC series includes 1:1, 3:1 and 3:3 static frequency converters designed to adapt voltage and frequency for industrial, marine, aeronautical, military and test-bench applications.",
    standard_fr: ["Conversion statique AC/DC/AC", "Fréquence de sortie régulée", "Régulation de tension", "Protections intégrées", "Capacité de surcharge", "Supervision locale"],
    standard_en: ["Static AC/DC/AC conversion", "Regulated output frequency", "Voltage regulation", "Integrated protections", "Overload capability", "Local monitoring"],
    options_fr: ["Transformateur d’isolement", "Sortie 50 / 60 / 400 Hz", "Bypass manuel ou statique", "Sortie auxiliaire 28 Vdc", "Cabinet marin / mobile", "Communication SNMP / IEC 61850"],
    options_en: ["Isolation transformer", "50 / 60 / 400 Hz output", "Manual or static bypass", "28 Vdc auxiliary output", "Marine / mobile cabinet", "SNMP / IEC 61850 communication"],
    summary_fr: [["Configuration","1:1 / 3:1 / 3:3"],["Puissance","Selon série et configuration"],["Tension entrée","Configurable selon réseau"],["Tension sortie","Configurable selon charge"],["Fréquence E/S","50 / 60 / 400 Hz selon modèle"],["Régulation tension","< 1 % possible selon modèle"],["THDv","< 2 % possible selon modèle et charge"],["Surcharge","110 % continu · niveaux supérieurs temporisés selon modèle"]],
    summary_en: [["Configuration","1:1 / 3:1 / 3:3"],["Power","According to series and configuration"],["Input voltage","Configurable according to mains"],["Output voltage","Configurable according to load"],["Input / output frequency","50 / 60 / 400 Hz depending on model"],["Voltage regulation","< 1% possible depending on model"],["THDv","< 2% possible depending on model and load"],["Overload","110% continuous · higher timed levels depending on model"]],
    compliance_fr: ["Bureau Veritas disponible selon modèle et projet", "ABS disponible selon modèle et projet", "DNV disponible selon modèle et projet", "Configuration MILSPEC disponible selon cahier des charges"],
    compliance_en: ["Bureau Veritas available depending on model and project", "ABS available depending on model and project", "DNV available depending on model and project", "MILSPEC configuration available according to specifications"]
  },
  transfer: {
    sld: "content/catalogue/images/sld/sts-standard.png",
    overview_fr: "La série STS regroupe des commutateurs de transfert statique destinés à transférer une charge critique entre deux sources AC compatibles. Le courant, le nombre de pôles, les seuils, la logique de transfert et le type de cabinet sont configurés selon l’installation.",
    overview_en: "The STS series includes static transfer switches designed to transfer a critical load between two compatible AC sources. Current, number of poles, thresholds, transfer logic and cabinet type are configured according to the installation.",
    standard_fr: ["Deux entrées AC", "Commutation statique", "Surveillance des sources", "Transfert automatique / manuel", "Protections intégrées", "Supervision locale"],
    standard_en: ["Two AC inputs", "Static switching", "Source monitoring", "Automatic / manual transfer", "Integrated protections", "Local monitoring"],
    options_fr: ["Bypass de maintenance", "Coupure du neutre", "Cabinet rack / mural / tour", "Redondance auxiliaire", "Communication SNMP / Modbus", "Câblage haut / bas / arrière"],
    options_en: ["Maintenance bypass", "Switched neutral", "Rack / wall / tower cabinet", "Auxiliary redundancy", "SNMP / Modbus communication", "Top / bottom / rear cabling"],
    summary_fr: [["Phase","Monophasée / triphasée"],["Courant","Selon modèle et cabinet"],["Pôles","1 à 4 selon configuration"],["Tension","Selon réseau et modèle"],["Fréquence","50 / 60 Hz selon modèle"],["Type de transfert","Break Before Make"],["Temps de transfert","Dépend du synchronisme et du modèle"],["Communication","RS-232 / RS-485 / TCP-IP / SNMP selon option"]],
    summary_en: [["Phase","Single-phase / three-phase"],["Current","According to model and cabinet"],["Poles","1 to 4 depending on configuration"],["Voltage","According to mains and model"],["Frequency","50 / 60 Hz depending on model"],["Transfer type","Break Before Make"],["Transfer time","Depends on synchronization and model"],["Communication","RS-232 / RS-485 / TCP-IP / SNMP as options"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Exigences Tier prises en compte selon architecture globale", "Rapports d’essais disponibles sur demande"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Tier requirements considered according to the overall architecture", "Test reports available on request"]
  },
  avrStatic: {
    sld: "content/catalogue/images/sld/avr-standard.png",
    overview_fr: "La série SVR regroupe des régulateurs statiques de tension sans pièces mécaniques mobiles, destinés à stabiliser une alimentation AC variable et à protéger les équipements sensibles contre les surtensions, sous-tensions et fluctuations du réseau.",
    overview_en: "The SVR series includes static voltage regulators with no moving mechanical parts, designed to stabilize a variable AC supply and protect sensitive equipment against overvoltage, undervoltage and mains fluctuations.",
    standard_fr: ["Régulation statique", "Correction rapide", "Régulation indépendante des phases", "Bypass automatique", "Protections réseau", "Affichage local"],
    standard_en: ["Static regulation", "Fast correction", "Independent phase regulation", "Automatic bypass", "Mains protections", "Local display"],
    options_fr: ["Bypass manuel", "Transformateur d’isolement", "Communication RS-485 / TCP-IP", "Dry contacts", "Indice IP renforcé", "Plages de tension étendues"],
    options_en: ["Manual bypass", "Isolation transformer", "RS-485 / TCP-IP communication", "Dry contacts", "Higher IP protection", "Extended voltage ranges"],
    summary_fr: [["Phase","Monophasée / triphasée"],["Puissance","Selon série et configuration"],["Tension nominale","Selon réseau"],["Plage d’entrée","Standard ou étendue selon modèle"],["Régulation","Jusqu’à ±2,5 % selon modèle"],["Vitesse correction","Selon série et tension"],["Technologie","Semi-conducteurs statiques"],["Communication","Disponible en option"]],
    summary_en: [["Phase","Single-phase / three-phase"],["Power","According to series and configuration"],["Nominal voltage","According to mains"],["Input range","Standard or extended depending on model"],["Regulation","Up to ±2.5% depending on model"],["Correction speed","According to series and voltage"],["Technology","Static semiconductors"],["Communication","Available as an option"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Rapports d’essais disponibles sur demande", "Certifications spécifiques disponibles selon projet"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Test reports available on request", "Project-specific certifications available"]
  },
  avrServo: {
    sld: "content/catalogue/images/sld/avr-standard.png",
    overview_fr: "La série OVR regroupe des servo-régulateurs automatiques de tension destinés à corriger les fluctuations du réseau avec une technologie électromécanique pilotée par microprocesseur. La plage d’entrée, la puissance, les protections et le bypass sont adaptés au projet.",
    overview_en: "The OVR series includes automatic servo voltage regulators designed to correct mains fluctuations using microprocessor-controlled electromechanical technology. Input range, power, protections and bypass are adapted to the project.",
    standard_fr: ["Régulation servo automatique", "Contrôle microprocesseur", "Protection haute / basse tension", "Mesure RMS", "Bypass manuel", "Protection thermique"],
    standard_en: ["Automatic servo regulation", "Microprocessor control", "High / low voltage protection", "RMS measurement", "Manual bypass", "Thermal protection"],
    options_fr: ["Plage d’entrée étendue", "Sortie réglable", "Communication distante", "Dry contacts", "Indice IP renforcé", "Configuration indoor / outdoor"],
    options_en: ["Extended input range", "Adjustable output", "Remote communication", "Dry contacts", "Higher IP protection", "Indoor / outdoor configuration"],
    summary_fr: [["Phase","Monophasée / triphasée"],["Puissance","Selon série et configuration"],["Tension nominale","Selon réseau"],["Plage d’entrée","Standard ou étendue selon modèle"],["Régulation","Jusqu’à ±1 % selon modèle"],["Vitesse correction","Selon série et tension"],["Technologie","Servo automatique"],["Bypass","Manuel intégré selon modèle"]],
    summary_en: [["Phase","Single-phase / three-phase"],["Power","According to series and configuration"],["Nominal voltage","According to mains"],["Input range","Standard or extended depending on model"],["Regulation","Up to ±1% depending on model"],["Correction speed","According to series and voltage"],["Technology","Automatic servo"],["Bypass","Integrated manual bypass depending on model"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Rapports d’essais disponibles sur demande", "Certifications spécifiques disponibles selon projet"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Test reports available on request", "Project-specific certifications available"]
  },
  dcdc: {
    sld: "content/catalogue/images/sld/dcdc-standard.png",
    overview_fr: "Convertisseur DC-DC industriel configurable destiné à adapter, isoler et stabiliser différents niveaux de tension continue dans les systèmes de contrôle et d’alimentation critique.",
    overview_en: "Configurable industrial DC-DC converter designed to adapt, isolate and stabilize different DC voltage levels in control and critical power systems.",
    standard_fr: ["Conversion DC/DC régulée", "Isolation galvanique", "Protections entrée / sortie", "Supervision locale"],
    standard_en: ["Regulated DC/DC conversion", "Galvanic isolation", "Input / output protections", "Local monitoring"],
    options_fr: ["Redondance", "Distribution DC", "Communication", "Plages DC personnalisées", "Indice IP renforcé"],
    options_en: ["Redundancy", "DC distribution", "Communication", "Custom DC ranges", "Higher IP protection"],
    summary_fr: [["Entrée","DC configurable"],["Sortie","DC régulée"],["Isolation","Galvanique selon modèle"],["Refroidissement","Naturel / forcé"],["Protection","Électronique"],["Montage","Armoire / rack"]],
    summary_en: [["Input","Configurable DC"],["Output","Regulated DC"],["Isolation","Galvanic depending on model"],["Cooling","Natural / forced"],["Protection","Electronic"],["Mounting","Cabinet / rack"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Rapports d’essais disponibles sur demande"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Test reports available on request"]
  },
  hfups: {
    sld: "content/catalogue/images/sld/rack-ups-standard.png",
    overview_fr: "UPS haute fréquence en ligne destiné aux charges informatiques, commerciales et techniques nécessitant une alimentation AC stable et une autonomie configurable.",
    overview_en: "High-frequency online UPS designed for IT, commercial and technical loads requiring stable AC power and configurable backup time.",
    standard_fr: ["Double conversion en ligne", "Bypass statique", "Chargeur batterie", "Écran et alarmes"],
    standard_en: ["Online double conversion", "Static bypass", "Battery charger", "Display and alarms"],
    options_fr: ["Autonomie étendue", "SNMP / Modbus", "Batteries externes", "Fonction parallèle", "Bypass de maintenance"],
    options_en: ["Extended backup time", "SNMP / Modbus", "External batteries", "Parallel operation", "Maintenance bypass"],
    summary_fr: [["Topologie","Double conversion en ligne"],["Entrée","AC 1Ph / 3Ph selon modèle"],["Sortie","AC 1Ph / 3Ph selon modèle"],["Fréquence","50 / 60 Hz"],["Batteries","Internes / externes"],["Bypass","Statique"]],
    summary_en: [["Topology","Online double conversion"],["Input","AC 1Ph / 3Ph depending on model"],["Output","AC 1Ph / 3Ph depending on model"],["Frequency","50 / 60 Hz"],["Batteries","Internal / external"],["Bypass","Static"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Rapports d’essais disponibles sur demande"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Test reports available on request"]
  },
  bess: {
    sld: "content/catalogue/images/sld/ess-standard.png",
    overview_fr: "Système de stockage d’énergie configurable combinant batteries, BMS et conversion bidirectionnelle pour l’autoconsommation, le secours et l’optimisation énergétique.",
    overview_en: "Configurable energy storage system combining batteries, BMS and bidirectional conversion for self-consumption, backup and energy optimization.",
    standard_fr: ["Batteries avec BMS", "Conversion bidirectionnelle", "Protection et supervision", "Gestion des modes énergie"],
    standard_en: ["Batteries with BMS", "Bidirectional conversion", "Protection and monitoring", "Energy mode management"],
    options_fr: ["Capacité batterie évolutive", "Couplage solaire", "Backup", "Monitoring cloud", "Armoires additionnelles"],
    options_en: ["Scalable battery capacity", "Solar coupling", "Backup", "Cloud monitoring", "Additional cabinets"],
    summary_fr: [["Technologie","Lithium selon modèle"],["Conversion","Bidirectionnelle"],["Application","Backup / autoconsommation"],["Supervision","BMS + EMS"],["Extension","Modules batterie"],["Installation","Selon modèle"]],
    summary_en: [["Technology","Lithium depending on model"],["Conversion","Bidirectional"],["Application","Backup / self-consumption"],["Monitoring","BMS + EMS"],["Expansion","Battery modules"],["Installation","Depending on model"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Certificats batterie disponibles selon fabricant", "Rapports d’essais disponibles sur demande"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Battery certificates available depending on manufacturer", "Test reports available on request"]
  },
  solar: {
    sld: "content/catalogue/images/sld/solar-inverter-standard.png",
    overview_fr: "Onduleur solaire off-grid ou hybride configurable destiné à convertir l’énergie photovoltaïque et à gérer les charges, les batteries et les sources auxiliaires selon la configuration retenue.",
    overview_en: "Configurable off-grid or hybrid solar inverter designed to convert photovoltaic energy and manage loads, batteries and auxiliary sources according to the selected configuration.",
    standard_fr: ["MPPT solaire", "Conversion DC/AC", "Gestion batterie", "Protections intégrées"],
    standard_en: ["Solar MPPT", "DC/AC conversion", "Battery management", "Integrated protections"],
    options_fr: ["Fonction hybride", "Entrée groupe électrogène", "Parallélisation", "Monitoring Wi-Fi / RS485", "Batteries lithium"],
    options_en: ["Hybrid function", "Generator input", "Parallel operation", "Wi-Fi / RS485 monitoring", "Lithium batteries"],
    summary_fr: [["Entrée","PV DC"],["Sortie","AC"],["Topologie","Off-grid / hybride"],["Batteries","VRLA / Lithium selon modèle"],["Supervision","Locale / distante"],["Fréquence","50 / 60 Hz"]],
    summary_en: [["Input","PV DC"],["Output","AC"],["Topology","Off-grid / hybrid"],["Batteries","VRLA / Lithium depending on model"],["Monitoring","Local / remote"],["Frequency","50 / 60 Hz"]],
    compliance_fr: ["Normes IEC / EN applicables selon configuration", "Marquage CE disponible selon modèle", "Certificats applicables disponibles sur demande"],
    compliance_en: ["Applicable IEC / EN standards depending on configuration", "CE marking available depending on model", "Applicable certificates available on request"]
  }
};
function imeTechnicalProfile(p){
  const series = String(p.series || p.commercialSeries || p.name || "").toLowerCase();
  let key = p.category;
  if(key === "charger") key = "rectifier";
  if(key === "avr") key = series.includes("ovr") ? "avrServo" : "avrStatic";
  const base = IME_TECHNICAL_PROFILES[key] || IME_TECHNICAL_PROFILES.ups;
  const isModular = /modular/i.test(String(p.productType||p.name||""));
  const isRack = /rack/i.test(String(p.productType||p.name||""));
  const copy = JSON.parse(JSON.stringify(base));
  if(isModular){
    copy.sld = "content/catalogue/images/sld/modular-ups-standard.png";
    copy.overview_fr = "Cette famille regroupe des UPS modulaires conçus pour fournir une alimentation continue, évolutive et maintenable aux charges critiques. La puissance, la redondance, l’autonomie, le bypass et les interfaces sont définis selon les besoins du projet.";
    copy.overview_en = "This family includes modular UPS systems designed to provide continuous, scalable and maintainable power to critical loads. Power, redundancy, backup time, bypass and interfaces are defined according to project requirements.";
    copy.standard_fr = ["Double conversion en ligne","Modules de puissance hot-swap","Bypass statique (STS)","Redondance N+1","Protections intégrées","Supervision locale"];
    copy.standard_en = ["Online double conversion","Hot-swappable power modules","Static bypass (STS)","N+1 redundancy","Integrated protections","Local monitoring"];
    copy.options_fr = ["Bypass de maintenance","Armoire batterie","SNMP / Modbus","Distribution personnalisée","Indice IP renforcé","Redondance système"];
    copy.options_en = ["Maintenance bypass","Battery cabinet","SNMP / Modbus","Custom distribution","Higher IP protection","System redundancy"];
    copy.summary_fr = [["Topologie","Double conversion en ligne"],["Puissance",p.power||"Configurable selon modèle"],["Phase",p.phase||"3Ph"],["Entrée",p.input||"AC 3Ph"],["Sortie",p.output||"AC 3Ph"],["Batteries",p.battery||"VRLA / Lithium"],["Redondance","N+1 selon configuration"],["Communication","Modbus / SNMP selon option"]];
    copy.summary_en = [["Topology","Online double conversion"],["Power",p.power||"Configurable depending on model"],["Phase",p.phase||"3Ph"],["Input",p.input||"AC 3Ph"],["Output",p.output||"AC 3Ph"],["Batteries",p.battery||"VRLA / Lithium"],["Redundancy","N+1 depending on configuration"],["Communication","Modbus / SNMP as options"]];
  } else if(isRack){ copy.sld = "content/catalogue/images/sld/rack-ups-standard.png"; }
  return copy;
}
function imeProfileLang(){ return imeModalLang() === "en" ? "en" : "fr"; }
function imeProfileOverview(tech){ return tech["overview_" + imeProfileLang()] || tech.overview_fr || ""; }
function imeProfileList(tech, key){ return tech[key + "_" + imeProfileLang()] || tech[key + "_fr"] || []; }
function imeProfileSummary(tech){ return tech["summary_" + imeProfileLang()] || tech.summary_fr || []; }
function imeProfileCompliance(tech){ return tech["compliance_" + imeProfileLang()] || tech.compliance_fr || []; }

function ensureProductModal(){
 if(document.getElementById("productModal")) return;
 const modal = document.createElement("div");
 modal.id = "productModal";
 modal.className = "product-modal";
 modal.setAttribute("hidden","");
 modal.innerHTML = `
  <div class="product-modal-backdrop" data-close-modal></div>
  <div class="product-modal-window" role="dialog" aria-modal="true" aria-labelledby="modalProductTitle">
    <button class="product-modal-close" type="button" data-close-modal aria-label="Fermer la fiche produit" title="Fermer">×</button>
    <div id="productModalContent"></div>
  </div>`;
 document.body.appendChild(modal);
 modal.querySelectorAll("[data-close-modal]").forEach(el => {
   el.addEventListener("click", closeProductModal);
 });
 document.addEventListener("keydown", e => {
   if(e.key === "Escape") closeProductModal();
 });
}
function formatSubtitle(p){
  const parts=[];
  if(p.category==='ups') parts.push('Continuité AC critique');
  if(p.category==='rectifier') parts.push('Alimentation DC industrielle');
  if(p.category==='charger') parts.push('Charge contrôlée batteries');
  if(p.category==='bess') parts.push('Stockage & flexibilité énergétique');
  if(p.category==='ev') parts.push('Infrastructure de recharge');
  if(p.category==='custom') parts.push('Solution sur mesure');
  parts.push(p.power);
  parts.push(p.battery);
  return parts.filter(Boolean).join(' · ');
}
function applicationChips(app){
  return String(app).split(',').map(x=>x.trim()).filter(Boolean).map(x=>`<span>${x}</span>`).join('');
}
function productHighlights(p){
  const cat = String(p.category || "").toLowerCase();
  const base = {
    ups: ["Double conversion", "Autonomie batterie", "Bypass statique", "Monitoring optionnel"],
    rectifier: ["Sortie DC stable", "Float / boost", "Alarmes disponibles", "Distribution DC"],
    charger: ["Charge contrôlée", "Protection batteries", "VRLA / Ni-Cd / Lithium", "Supervision"],
    bess: ["Stockage lithium", "PCS / EMS / BMS", "Peak shaving", "Hybridation"],
    ev: ["AC / DC charging", "Load management", "Fleet ready", "Scalable"],
    custom: ["Voltage spécifique", "OEM possible", "Design projet", "Documentation dédiée"]
  };
  return base[cat] || base.custom;
}
function productApplications(p){
  return String(p.application || "Industrial, Infrastructure, Critical power")
    .split(",")
    .map(x => x.trim())
    .filter(Boolean)
    .slice(0,4);
}
function imeProductImage(p){
  const image = String(p.image || "").trim();
  if(image) return image;
  const cat = String(p.category || "").toLowerCase();
  const name = String(p.name || "").toLowerCase();
  if(cat === "ups" || name.includes("ups")) return "content/catalogue/images/catalogue-default.webp";
  if(cat === "rectifier" || name.includes("rectifier") || name.includes("redresseur")) return "content/catalogue/images/catalogue-default.webp";
  if(cat === "charger" || name.includes("charger") || name.includes("chargeur")) return "content/catalogue/images/catalogue-default.webp";
  if(cat === "bess" || name.includes("bess") || name.includes("storage")) return "content/commun/images/logo/logo-ime-mono.jpg";
  if(cat === "ev" || name.includes("ev") || name.includes("charging") || name.includes("recharge")) return "content/commun/images/logo/logo-ime-mono.jpg";
  return "content/commun/images/logo/logo-ime-mono.jpg";
}
function imeProductBadge(p){
  const seg = String(p.segment || "").toLowerCase();
  const type = String(p.productType || p.family || "Solution énergétique");
  const prefix = seg === "industrial" ? "INDUSTRIEL" : seg === "commercial" ? "COMMERCIAL" : "SOLUTION";
  return `${prefix} · ${type}`.toUpperCase();
}
function imeProductSubtitle(p){
  const cat = String(p.category || "").toLowerCase();
  return ({
    ups:"Systèmes UPS pour continuité d’alimentation AC critique.",
    rectifier:"Systèmes de redressement AC/DC pour alimentation DC critique.",
    inverter:"Onduleurs industriels DC/AC pour charges critiques.",
    fc:"Convertisseurs statiques de fréquence pour applications spéciales.",
    transfer:"Systèmes de transfert statique pour charges sensibles.",
    avr:"Régulation de tension pour réseaux instables.",
    dcdc:"Conversion DC-DC pour infrastructures et systèmes batteries.",
    ev:"Infrastructure de recharge AC/DC pour mobilité électrique."
  })[cat] || "Solution énergétique industrielle adaptée aux environnements critiques.";
}
function imeProductDescription(p){
  const cat = String(p.category || "").toLowerCase();
  return p.longDesc || p.details || ({
    ups:"Assure la continuité d’alimentation pour les charges sensibles, les infrastructures IT, les sites industriels et les environnements où l’arrêt d’exploitation n’est pas acceptable.",
    rectifier:"Fournit une alimentation DC stable pour les sous-stations, installations industrielles et systèmes de contrôle critiques. Maintient les batteries de secours prêtes à l’emploi pour les systèmes d’urgence, de contrôle DC et les applications de sauvegarde critiques.",
    charger:"Maintient les bancs batteries en condition opérationnelle pour les systèmes de secours, les applications industrielles DC, les sous-stations et les installations critiques.",
    bess:"Permet le stockage, la stabilisation et l’optimisation de l’énergie pour les sites industriels, les systèmes hybrides, le backup et la réduction des pics de consommation.",
    ev:"Permet le déploiement d’une infrastructure de recharge fiable, évolutive et adaptée aux sites commerciaux, aux flottes et aux environnements industriels.",
    custom:"Répond aux exigences particulières de tension, environnement, certification, intégration OEM ou contraintes mécaniques spécifiques au projet."
  })[cat] || p.desc || "Solution conçue pour garantir fiabilité, continuité et performance dans les environnements industriels critiques.";
}
function imeBenefits(p){
  const cat = String(p.category || "").toLowerCase();
  return ({
    ups:[["Fiabilité continue","Sécurise les charges sensibles."],["Autonomie maîtrisée","Configurations batteries selon besoin."],["Maintenance simplifiée","Architecture pensée pour l’exploitation."]],
    rectifier:[["Fiabilité continue","Conçu pour un fonctionnement continu."],["Alimentation stable","Sortie DC régulée pour équipements critiques."],["Maintenance simplifiée","Intervention rapide et efficace."]],
    charger:[["Charge contrôlée","Gestion float/boost adaptée."],["Protection batteries","Préserve la durée de vie batterie."],["Supervision","Alarmes et monitoring selon besoin."]],
    bess:[["Résilience énergétique","Backup et continuité."],["Optimisation","Peak shaving et gestion énergie."],["Hybridation","Solaire, réseau et stockage."]],
    ev:[["Déploiement évolutif","Architecture adaptée aux sites."],["Gestion de charge","Optimisation de puissance."],["Supervision","Exploitation simplifiée."]],
    custom:[["Design spécifique","Adapté au projet."],["Intégration OEM","Configuration selon exigence."],["Documentation dédiée","Support engineering."]]
  })[cat] || [["Fiabilité","Solution industrielle."],["Performance","Architecture adaptée."],["Support","Accompagnement technique."]];
}
function imeSpecRows(p){
  return [
    ["Modèle client", p.reference || p.name || "-"],
    ["Code CRM", p.crmCode || "-"],
    ["Série commerciale", p.series || "-"],
    ["Catégorie", p.segment === "industrial" ? "Système industriel configurable" : "Système standard prédéfini"],
    ["Famille", p.productType || p.family || "-"],
    ["Puissance", p.power || "-"],
    ["Phase", p.phase || "-"],
    ["Entrée", p.input || "-"],
    ["Sortie", p.output || "-"],
    ["Batterie", p.battery || "-"],
    ["Options", p.options || "Configuration selon projet"]
  ];
}
function imeApplications(p){
  const raw=String(p.application||"").split(",").map(x=>x.trim()).filter(Boolean);
  if(raw.length) return raw.slice(0,5);
  const cat=String(p.category||"").toLowerCase();
  return ({ups:["Data centers","Industrie","Télécom"],rectifier:["Substations","Utilities","DC Systems","Industrial","Control Systems"],charger:["Backup","Substations","UPS batteries"],bess:["Backup","Peak shaving","Hybrid energy"],ev:["Commercial","Fleet","Industrial"],custom:["OEM","Marine","Industrial"]})[cat] || ["Industrial","Critical power"];
}
function imePdfForProduct(p){
  if(!p) return null;
  const lang = imeProfileLang();
  const selected = lang === "en" ? p.datasheetEn : p.datasheetFr;
  return selected ? selected : null;
}
function imeDownloadPdf(url){
  const link=document.createElement("a");
  link.href=url;
  link.download=(String(url).split("/").pop()||"fiche-technique.pdf").split("?")[0];
  document.body.appendChild(link);
  link.click();
  link.remove();
}
function imeShowDocumentUnavailable(){
  const message = imeProfileLang() === "en"
    ? "This document is not available in English. Please contact IM Energie."
    : "Ce document n’est pas disponible dans cette langue. Veuillez contacter IM Énergie.";
  const existing = document.querySelector(".ime-document-toast");
  if(existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "ime-document-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(()=>toast.classList.add("is-visible"));
  window.setTimeout(()=>{
    toast.classList.remove("is-visible");
    window.setTimeout(()=>toast.remove(), 220);
  }, 3600);
}
function imeHandleDatasheet(p){
  const pdf = imePdfForProduct(p);
  if(pdf){ imeDownloadPdf(pdf); return; }
  imeShowDocumentUnavailable();
}
function imeGeneratePdf(p){
  const specs = imeSpecRows(p);
  const apps  = imeApplications(p);
  const badge = imeProductBadge(p);
  const desc  = imeProductDescription(p);
  const sub   = imeProductSubtitle(p);
  const win = window.open("","_blank","width=900,height=700");
  win.document.write(`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Fiche Produit — ${p.name || "Produit"}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:'DM Sans',Arial,sans-serif;background:#fff;color:#1A2744;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  .header{background:#031B4E;padding:28px 40px;display:flex;align-items:center;justify-content:space-between;}
  .header-brand{color:#fff;}
  .header-brand strong{display:block;font-size:18px;letter-spacing:.02em;}
  .header-brand span{font-size:9px;color:rgba(255,255,255,.50);letter-spacing:.18em;text-transform:uppercase;}
  .header-badge{background:rgba(217,154,19,.15);border:1px solid rgba(217,154,19,.30);color:#D9A441;padding:6px 14px;border-radius:3px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;}
  .gold-bar{height:3px;background:linear-gradient(90deg,#D9A441,#F2C05A,transparent);}
  .body{padding:36px 40px;}
  .category{font-size:8px;font-weight:700;letter-spacing:.20em;text-transform:uppercase;color:#D9A441;margin-bottom:10px;}
  h1{font-size:28px;font-weight:400;color:#031B4E;letter-spacing:-.02em;padding-bottom:14px;border-bottom:2px solid #D9A441;margin-bottom:14px;}
  .subtitle{font-size:13px;font-weight:500;color:#1A2744;margin-bottom:8px;}
  .desc{font-size:12px;color:#5A6478;line-height:1.70;margin-bottom:28px;}
  .section-label{font-size:8px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#031B4E;border-top:1px solid rgba(3,27,78,.10);padding-top:14px;margin-bottom:12px;}
  .specs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:24px;}
  .spec-cell{border:1px solid rgba(3,27,78,.10);border-left:2px solid #D9A441;border-radius:4px;padding:10px 12px;background:#FAFAFA;}
  .spec-cell small{display:block;font-size:9px;font-weight:600;letter-spacing:.10em;text-transform:uppercase;color:#8A96B0;margin-bottom:3px;}
  .spec-cell strong{font-size:12px;font-weight:700;color:#031B4E;}
  .apps{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:28px;}
  .app-tag{padding:5px 12px;border:1px solid rgba(3,27,78,.12);border-radius:3px;font-size:10px;font-weight:600;color:#031B4E;}
  .footer{border-top:1px solid rgba(3,27,78,.10);padding:16px 40px;display:flex;align-items:center;justify-content:space-between;}
  .footer span{font-size:9px;color:#8A96B0;letter-spacing:.06em;}
  @media print{body{margin:0;}@page{margin:0;size:A4;}}
</style>
</head>
<body>
<div class="header">
  <div class="header-brand"><strong>Invest Mentor Énergie</strong><span>Engineering · Power · Industrial Solutions</span></div>
  <span class="header-badge">Fiche Technique</span>
</div>
<div class="gold-bar"></div>
<div class="body">
  <div class="category">${badge}</div>
  <h1>${p.name || "Solution industrielle"}</h1>
  <p class="subtitle">${sub}</p>
  <p class="desc">${desc}</p>
  <div class="section-label">Données techniques</div>
  <div class="specs">${specs.map(r=>`<div class="spec-cell"><small>${r[0]}</small><strong>${r[1]}</strong></div>`).join("")}</div>
  <div class="section-label">Applications</div>
  <div class="apps">${apps.map(a=>`<span class="app-tag">${a}</span>`).join("")}</div>
</div>
<div class="footer">
  <span><strong style="color:#031B4E">Invest Mentor Énergie</strong> · Istanbul, Türkiye · www.investmentor.com.tr</span>
  <span>Document généré le ${new Date().toLocaleDateString("fr-FR")}</span>
</div>
<script>window.onload=function(){window.print();}<\/script>
</body></html>`);
  win.document.close();
}
function imeModalIcon(i){return ["▦","ϟ","∿","━","▣","☷"][i]||"•";}
function imeProductImages(p){
  const imgs = [];
  const add = (v) => {
    v = String(v || "").trim();
    if(v && !imgs.includes(v)) imgs.push(v);
  };
  if(Array.isArray(p.productImages) && p.productImages.length){
    p.productImages.forEach(add);
    return imgs;
  }
  add(p.image);
  add(p.image2);
  add(p.image3);
  const cat = String(p.category || "").toLowerCase();
  const pools = {
    ups:      ["content/catalogue/images/catalogue-default.webp","content/catalogue/images/catalogue-project-default.webp","content/catalogue/images/catalogue-default.webp"],
    rectifier:["content/catalogue/images/catalogue-project-default.webp","content/catalogue/images/catalogue-project-default.webp","content/catalogue/images/catalogue-default.webp"],
    charger:  ["content/catalogue/images/catalogue-default.webp","content/catalogue/images/catalogue-default.webp","content/catalogue/images/catalogue-default.webp"],
    bess:     ["content/catalogue/images/catalogue-default.webp","content/catalogue/images/catalogue-default.webp","content/catalogue/images/catalogue-project-default.webp"],
    ev:       ["content/catalogue/images/catalogue-default.webp","content/catalogue/images/catalogue-expertise-default.webp","content/catalogue/images/catalogue-project-default.webp"],
    custom:   ["content/catalogue/images/catalogue-project-default.webp","content/catalogue/images/catalogue-project-default.webp","content/catalogue/images/catalogue-default.webp"]
  };
  (pools[cat] || pools.custom).forEach(add);
  return imgs.slice(0,3);
}
function imeQuoteUrl(p){
  return "contact.html?product=" + encodeURIComponent(p.name || "Produit catalogue") + "&request=quote#contact-form";
}

function imeModalLang(){
  try{return (localStorage.getItem("ime_lang") || document.documentElement.lang || "fr") === "en" ? "en" : "fr";}catch(e){return document.documentElement.lang === "en" ? "en" : "fr";}
}
const IME_MODAL_EN = {
  "INDUSTRIEL":"INDUSTRIAL","COMMERCIAL":"COMMERCIAL","SOLUTION":"SOLUTION",
  "Solution énergétique":"Energy solution","Solution industrielle":"Industrial solution",
  "Famille":"Family","Phase":"Phase","Série":"Series","Tranche de capacités":"Capacity range","Batterie":"Battery",
  "Présentation":"Overview","Applications":"Applications","Fonctions standard":"Standard features","Options disponibles":"Available options",
  "Résumé technique":"Technical summary","Paramètre":"Parameter","Plage / valeur":"Range / value",
  "Schéma unifilaire standard (SLD)":"Standard Single-Line Diagram (SLD)",
  "Architecture de référence. La configuration finale dépend des caractéristiques validées pour le projet.":"Reference architecture. The final configuration depends on the project-approved specifications.",
  "Télécharger la fiche technique":"Download datasheet","Demander un devis":"Request a quotation",
  "Les images sont indicatives. Le produit réel peut différer selon la configuration.":"Images are for reference only. The actual product may vary according to the selected configuration.",
  "Image précédente":"Previous image","Image suivante":"Next image",
  "UPS modulaire conçu pour assurer une alimentation continue et évolutive des charges critiques. La puissance, la redondance, l’autonomie et les interfaces sont dimensionnées selon les besoins du projet.":"Modular UPS designed to provide continuous, scalable power for critical loads. Power, redundancy, backup time and interfaces are sized according to project requirements.",
  "Double conversion en ligne":"Online double conversion","Modules de puissance hot-swap":"Hot-swappable power modules","Bypass statique (STS)":"Static bypass (STS)","Redondance N+1":"N+1 redundancy",
  "Bypass de maintenance":"Maintenance bypass","Armoire batterie":"Battery cabinet","Distribution personnalisée":"Custom distribution","Indice IP renforcé":"Enhanced IP rating",
  "Puissance":"Power","Entrée":"Input","Sortie":"Output","Batteries":"Batteries","Topologie":"Topology","Fréquence":"Frequency","Technologie":"Technology","Installation":"Installation","Isolation":"Isolation","Refroidissement":"Cooling","Protection":"Protection","Montage":"Mounting","Application":"Application","Conversion":"Conversion","Supervision":"Monitoring","Extension":"Expansion","Bypass":"Bypass",
  "Configurable":"Configurable","Statique":"Static","Galvanique":"Galvanic","Naturel / forcé":"Natural / forced","Électronique":"Electronic","Armoire / rack":"Cabinet / rack","Interne / externe":"Internal / external","Internes / externes":"Internal / external","Locale / distante":"Local / remote","Indoor selon modèle":"Indoor depending on model","Indoor / outdoor selon option":"Indoor / outdoor depending on option",
  "UPS industriel en ligne conçu pour protéger les charges critiques contre les coupures, variations de tension et perturbations réseau, avec une architecture configurable selon le projet.":"Online industrial UPS designed to protect critical loads against outages, voltage variations and grid disturbances, with a project-configurable architecture.",
  "UPS haute fréquence en ligne pour les charges informatiques, commerciales et techniques nécessitant une alimentation AC stable et une autonomie configurable.":"High-frequency online UPS for IT, commercial and technical loads requiring stable AC power and configurable backup time.",
  "Système de stockage d’énergie configurable combinant batteries, BMS et conversion bidirectionnelle pour autoconsommation, secours et optimisation énergétique.":"Configurable energy storage system combining batteries, BMS and bidirectional conversion for self-consumption, backup and energy optimization.",
  "Onduleur solaire off-grid ou hybride conçu pour convertir l’énergie photovoltaïque et gérer les charges, les batteries et les sources auxiliaires selon la configuration retenue.":"Off-grid or hybrid solar inverter designed to convert photovoltaic energy and manage loads, batteries and auxiliary sources according to the selected configuration.",
  "Conversion DC/DC régulée":"Regulated DC/DC conversion","Isolation galvanique":"Galvanic isolation","Protections entrée / sortie":"Input / output protection","Supervision locale":"Local monitoring",
  "Redondance":"Redundancy","Distribution DC":"DC distribution","Communication":"Communication","Plages DC personnalisées":"Custom DC ranges",
  "Chargeur batterie":"Battery charger","Écran et alarmes":"Display and alarms","Autonomie étendue":"Extended backup time","Batteries externes":"External batteries","Fonction parallèle":"Parallel operation",
  "Batteries avec BMS":"Batteries with BMS","Conversion bidirectionnelle":"Bidirectional conversion","Protection et supervision":"Protection and monitoring","Gestion des modes énergie":"Energy mode management",
  "Capacité batterie évolutive":"Scalable battery capacity","Couplage solaire":"Solar coupling","Armoires additionnelles":"Additional cabinets",
  "MPPT solaire":"Solar MPPT","Conversion DC/AC":"DC/AC conversion","Gestion batterie":"Battery management","Protections intégrées":"Integrated protection","Fonction hybride":"Hybrid function","Entrée groupe électrogène":"Generator input","Parallélisation":"Parallel operation","Batteries lithium":"Lithium batteries",
  "Industrie":"Industry","Télécom":"Telecom","Sous-stations":"Substations","Systèmes DC":"DC systems","Contrôle industriel":"Industrial control","Secours":"Backup","Autoconsommation":"Self-consumption","Énergie hybride":"Hybrid energy"
};

Object.assign(IME_MODAL_EN, {
  "Solution UPS industrielle configurable destinée à assurer la continuité d’alimentation des charges critiques. L’architecture, les tensions, l’autonomie, les protections et les interfaces sont adaptées aux exigences du projet.": "Configurable industrial UPS solution designed to ensure power continuity for critical loads. Architecture, voltages, backup time, protection and interfaces are adapted to project requirements.",
  "Transformateur d’isolement": "Isolation transformer",
  "Redondance parallèle": "Parallel redundancy",
  "Supervision locale": "Local monitoring",
  "Protections AC/DC": "AC/DC protection",
  "Transformateur de sortie": "Output transformer",
  "Redondance 2×100 %": "2×100% redundancy",
  "Distribution AC": "AC distribution",
  "Disponible selon configuration": "Available depending on configuration",
  "Transformateur en option": "Optional transformer",
  "Redondance commande": "Control redundancy",
  "Mesure réseau": "Mains measurement",
  "Communication distante": "Remote communication",
  "Régulation automatique": "Automatic voltage regulation",
  "Protection surtension / sous-tension": "Overvoltage / undervoltage protection",
  "Bypass manuel": "Manual bypass",
  "Mesures électriques": "Electrical measurements",
  "Technologie servo ou statique": "Servo or static technology",
  "Monitoring distant": "Remote monitoring",
  "Data centers": "Data centers",
  "Utilities": "Utilities",
  "Industrial": "Industrial",
  "Oil & Gas": "Oil & Gas",
  "Santé": "Healthcare",
  "Transports": "Transportation",
  "Énergie": "Energy",
  "Pétrole & Gaz": "Oil & Gas",
  "Système industriel configurable": "Configurable industrial system",
  "Système standard prédéfini": "Predefined standard system",
  "Configuration selon projet": "Project-specific configuration",
  "Solution industrielle": "Industrial solution",
  "Solution conçue pour garantir fiabilité, continuité et performance dans les environnements industriels critiques.": "Solution designed to ensure reliability, continuity and performance in critical industrial environments."
});
const IME_MODAL_EN_NORMALIZED = Object.fromEntries(Object.entries(IME_MODAL_EN).map(([k,v]) => [String(k).normalize('NFKC').replace(/[’‘]/g, "'").replace(/\s+/g,' ').trim(), v]));

function imeModalTr(value){
  if(value === null || value === undefined) return value;
  if(imeModalLang() !== "en") return value;
  const text=String(value);
  if(IME_MODAL_EN[text]) return IME_MODAL_EN[text];
  const normalized=text.normalize('NFKC').replace(/[’‘]/g, "'").replace(/\s+/g,' ').trim();
  if(IME_MODAL_EN_NORMALIZED[normalized]) return IME_MODAL_EN_NORMALIZED[normalized];
  if(window.IME_TRANSLATIONS_FULL){
    if(window.IME_TRANSLATIONS_FULL[text]) return window.IME_TRANSLATIONS_FULL[text];
    const found=Object.keys(window.IME_TRANSLATIONS_FULL).find(k=>String(k).normalize('NFKC').replace(/[’‘]/g, "'").replace(/\s+/g,' ').trim()===normalized);
    if(found) return window.IME_TRANSLATIONS_FULL[found];
  }
  return text.replace(/^INDUSTRIEL · /,"INDUSTRIAL · ");
}


const IME_OVERVIEW_EN = {
  "Solution UPS industrielle configurable destinée à assurer la continuité d’alimentation des charges critiques. L’architecture, les tensions, l’autonomie, les protections et les interfaces sont adaptées aux exigences du projet.": "Configurable industrial UPS solution designed to ensure power continuity for critical loads. The architecture, voltages, backup time, protection and interfaces are adapted to project requirements.",
  "UPS modulaire conçu pour assurer une alimentation continue et évolutive des charges critiques. La puissance, la redondance, l’autonomie et les interfaces sont dimensionnées selon les besoins du projet.": "Modular UPS designed to provide continuous and scalable power for critical loads. Power, redundancy, backup time and interfaces are sized according to project requirements.",
  "Système redresseur-chargeur industriel pour alimentation DC sécurisée, charge de batteries stationnaires et distribution continue dans les infrastructures critiques.": "Industrial rectifier-charger system for secure DC power supply, stationary battery charging and continuous distribution in critical infrastructure.",
  "Onduleur industriel DC/AC pour alimenter des charges AC critiques à partir d’un réseau continu ou d’un parc batteries, avec architecture et bypass configurables.": "Industrial DC/AC inverter designed to supply critical AC loads from a DC network or battery bank, with configurable architecture and bypass.",
  "Convertisseur statique de fréquence destiné à adapter tension et fréquence pour les applications industrielles, marines, militaires et bancs d’essais.": "Static frequency converter designed to adapt voltage and frequency for industrial, marine, military and test-bench applications.",
  "Commutateur statique conçu pour transférer rapidement une charge critique entre deux sources AC compatibles, sans interruption perceptible lorsque les conditions de synchronisme sont respectées.": "Static transfer switch designed to rapidly transfer a critical load between two compatible AC sources without perceptible interruption when synchronization conditions are met.",
  "Régulateur de tension industriel destiné à stabiliser une alimentation AC variable et à protéger les équipements sensibles contre les fluctuations du réseau.": "Industrial voltage regulator designed to stabilize a variable AC supply and protect sensitive equipment against grid fluctuations.",
  "Convertisseur DC-DC industriel pour adapter, isoler et stabiliser différents niveaux de tension continue dans les systèmes de contrôle et d’alimentation critique.": "Industrial DC-DC converter designed to adapt, isolate and stabilize different DC voltage levels in control and critical power systems.",
  "UPS haute fréquence en ligne pour les charges informatiques, commerciales et techniques nécessitant une alimentation AC stable et une autonomie configurable.": "High-frequency online UPS for IT, commercial and technical loads requiring stable AC power and configurable backup time.",
  "Système de stockage d’énergie configurable combinant batteries, BMS et conversion bidirectionnelle pour autoconsommation, secours et optimisation énergétique.": "Configurable energy storage system combining batteries, BMS and bidirectional conversion for self-consumption, backup and energy optimization.",
  "Onduleur solaire off-grid ou hybride conçu pour convertir l’énergie photovoltaïque et gérer les charges, les batteries et les sources auxiliaires selon la configuration retenue.": "Off-grid or hybrid solar inverter designed to convert photovoltaic energy and manage loads, batteries and auxiliary sources according to the selected configuration."
};

function imeOverviewText(tech){
  if(imeModalLang() !== "en") return tech.overview;
  return IME_OVERVIEW_EN[tech.overview] || imeModalTr(tech.overview);
}

function openProductModal(index){
 ensureProductModal();
 const p = window.currentFilteredProducts[index];
 if(!p) return;
 const modal = document.getElementById("productModal");
 const content = document.getElementById("productModalContent");
 const quoteUrl = imeQuoteUrl(p);
 const images = imeProductImages(p);
 const tech = imeTechnicalProfile(p);
 const apps = imeApplications(p);
 const tr = imeModalTr;
 const hasDatasheet = Boolean(imePdfForProduct(p));
 const datasheetLabel = hasDatasheet
   ? tr("Télécharger la fiche technique")
   : (imeProfileLang()==="en" ? "Document unavailable" : "Document indisponible");
 window.__imeCurrentProduct = p;
 window.__imeCurrentProductIndex = index;
 content.innerHTML = `
  <div class="ime-product-showcase-modal">
    <aside class="ime-showcase-left">
      <div class="ime-showcase-image-hero">
        <img id="imeShowcaseMainImage" src="${images[0]}" alt="${p.name || 'Produit'}" onerror="this.onerror=null;this.style.opacity='.3';">
        ${images.length > 1 ? `
        <button type="button" class="ime-showcase-gallery-nav ime-showcase-gallery-prev" data-gallery-prev aria-label="${tr("Image précédente")}">‹</button>
        <button type="button" class="ime-showcase-gallery-nav ime-showcase-gallery-next" data-gallery-next aria-label="${tr("Image suivante")}">›</button>
        <div class="ime-showcase-dots">${images.map((_, i)=>`<button type="button" class="ime-showcase-dot${i===0?' active':''}" data-dot-idx="${i}" aria-label="Image ${i+1}"></button>`).join("")}</div>
        <span class="ime-showcase-image-count" data-gallery-count>1 / ${images.length}</span>` : ''}
      </div>
      <p class="ime-showcase-image-note">${tr("Les images sont indicatives. Le produit réel peut différer selon la configuration.")}</p>
      <div class="ime-showcase-brand-sig">
        <img src="content/commun/images/logo/logo-ime-mono.jpg" alt="Invest Mentor Energie" onerror="this.onerror=null;this.style.opacity='.3';">
        <span>Engineering · Power<br>Industrial Solutions</span>
      </div>
    </aside>
    <section class="ime-showcase-right">
      <div class="ime-showcase-scroll">
        <header class="ime-modal-head">
          <span class="ime-showcase-category">${tr(imeProductBadge(p))}</span>
          <h2>${p.reference || p.name || "Solution industrielle"}</h2>
          <p class="ime-showcase-subtitle">${tr(p.productType || p.name)} · ${tr(p.series || p.commercialSeries || "")}</p>
        </header>
        <div class="ime-key-facts">
          ${[["Famille",p.productType||p.family],["Phase",p.phase],["Série",p.series||p.commercialSeries],["Tranche de capacités",p.power],["Batterie",p.battery]].map((r,i)=>`<div><small>${tr(r[0])}</small><strong>${tr(r[1]||'-')}</strong></div>`).join("")}
        </div>
        <section class="ime-detail-section">
          <h3>${tr("Présentation")}</h3>
          <p class="ime-overview">${imeProfileOverview(tech)}</p>
        </section>
        <section class="ime-detail-section">
          <h3>${tr("Applications")}</h3>
          <div class="ime-showcase-apps">${apps.map(item=>`<span>${tr(item)}</span>`).join("")}</div>
        </section>
        <section class="ime-detail-section ime-features-grid">
          <div><h3>${tr("Fonctions standard")}</h3><ul>${imeProfileList(tech,"standard").map(x=>`<li>${x}</li>`).join("")}</ul></div>
          <div><h3>${tr("Options disponibles")}</h3><ul>${imeProfileList(tech,"options").map(x=>`<li>${x}</li>`).join("")}</ul></div>
        </section>
        <section class="ime-detail-section">
          <h3>${imeProfileLang()==="en" ? "Reference technical overview" : "Aperçu technique de référence"}</h3>
          <div class="ime-tech-table"><div class="ime-tech-row head"><span>${imeProfileLang()==="en" ? "Parameter" : "Paramètre"}</span><span>${imeProfileLang()==="en" ? "Range / value" : "Plage / valeur"}</span></div>${imeProfileSummary(tech).map(r=>`<div class="ime-tech-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}</div>
        </section>
        <section class="ime-detail-section ime-compliance-section">
          <h3>${imeProfileLang()==="en" ? "Available standards and certifications" : "Normes et certifications disponibles"}</h3>
          <p class="ime-compliance-note">${imeProfileLang()==="en" ? "Available standards, tests, certifications and approvals depend on the manufacturer, model, power rating and selected configuration. Applicable documents may be provided on request after technical validation." : "Les normes, essais, certifications et homologations disponibles dépendent du fabricant, du modèle, de la puissance et de la configuration retenue. Les documents applicables peuvent être fournis sur demande après validation technique."}</p>
          <ul class="ime-compliance-list">${imeProfileCompliance(tech).map(x=>`<li>${x}</li>`).join("")}</ul>
        </section>
        <section class="ime-detail-section ime-sld-section">
          <h3>${imeProfileLang()==="en" ? "Standard Single Line Diagram (SLD)" : "Schéma unifilaire standard (SLD)"}</h3>
          <p class="ime-sld-note">${imeProfileLang()==="en" ? "The diagram shown represents a standard reference architecture. The final electrical configuration depends on the selected model and validated project requirements." : "Le schéma présenté illustre une architecture de référence. La configuration électrique finale dépend du modèle retenu et des exigences validées pour le projet."}</p>
          <div class="ime-sld-frame"><img src="${tech.sld}" alt="${imeProfileLang()==="en" ? "Standard Single Line Diagram" : "Schéma unifilaire standard"} ${tr(p.productType || p.name)}" loading="lazy"></div>
          <p class="ime-family-disclaimer">${imeProfileLang()==="en" ? "The information shown describes the configuration possibilities of this product family. Final performance, standards, certifications and options are specified in the datasheet of the selected product." : "Les informations présentées décrivent les possibilités de configuration de cette famille de produits. Les performances, normes, certifications et options définitives sont précisées dans la fiche technique du produit sélectionné."}</p>
        </section>
      </div>
      <div class="ime-showcase-actions">
        <button class="ime-showcase-btn secondary${hasDatasheet ? "" : " is-unavailable"}" type="button" aria-disabled="${hasDatasheet ? "false" : "true"}" onclick="imeHandleDatasheet(window.__imeCurrentProduct)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg> ${datasheetLabel}
        </button>
        <button class="ime-showcase-btn primary" type="button" onclick="closeProductModal();setTimeout(function(){window.location.href='${quoteUrl}';},120);">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5 19.79 19.79 0 01.82 2.74 2 2 0 012.82.74h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L7.09 8.36a16 16 0 006.55 6.55l1-1a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/></svg> ${tr("Demander un devis")}
        </button>
      </div>
    </section>
  </div>`;
 const dotsEl = content.querySelectorAll(".ime-showcase-dot");
 const mainImgEl = content.querySelector("#imeShowcaseMainImage");
 const prevBtn = content.querySelector("[data-gallery-prev]");
 const nextBtn = content.querySelector("[data-gallery-next]");
 let galleryIndex = 0;
 function setGalleryImage(idx){
   if(!mainImgEl || !images.length) return;
   galleryIndex = (idx + images.length) % images.length;
   mainImgEl.classList.add("is-switching");
   window.setTimeout(function(){mainImgEl.src = images[galleryIndex];mainImgEl.classList.remove("is-switching");},90);
   dotsEl.forEach((d, i) => d.classList.toggle("active", i === galleryIndex));
   const countEl = content.querySelector("[data-gallery-count]");
   if(countEl) countEl.textContent = (galleryIndex + 1) + " / " + images.length;
 }
 dotsEl.forEach(dot => dot.addEventListener("click", e=>{e.stopPropagation();setGalleryImage(parseInt(dot.getAttribute("data-dot-idx"),10));}));
 if(prevBtn) prevBtn.addEventListener("click", e=>{e.stopPropagation();setGalleryImage(galleryIndex-1);});
 if(nextBtn) nextBtn.addEventListener("click", e=>{e.stopPropagation();setGalleryImage(galleryIndex+1);});
 modal.removeAttribute("hidden");
 document.body.classList.add("modal-open");
}

function closeProductModal(){
 const modal = document.getElementById("productModal");
 if(modal) modal.setAttribute("hidden","");
 document.body.classList.remove("modal-open");
}
function setRadioValue(name, value){
 document.querySelectorAll(`input[name="${name}"]`).forEach(input=>{
   input.checked = input.value === value;
 });
}
function syncAllFiltersFromTop(){
 setRadioValue("sideCategory", document.getElementById("categoryFilter")?.value || "all");
 setRadioValue("sideApplication", document.getElementById("applicationFilter")?.value || "all");
 setRadioValue("sideBatterie", document.getElementById("batteryFilter")?.value || "all");
 setRadioValue("sidePower", document.getElementById("powerFilter")?.value || "all");
}
function resetCatalogueFilters(){
 const search=document.getElementById("searchInput"); if(search) search.value="";
 ["categoryFilter","applicationFilter","batteryFilter","powerFilter"].forEach(id=>{
   const el=document.getElementById(id); if(el) el.value="all";
 });
 setRadioValue("sideCategory", "all");
 setRadioValue("sideApplication", "all");
 setRadioValue("sideBatterie", "all");
 setRadioValue("sidePower", "all");
 imeResetCataloguePage();
 renderProducts();
}
function productMatchesSelect(p, filters){
 const safe = (v) => String(v || "");
 const text=`${safe(p.reference)} ${safe(p.crmCode)} ${safe(p.series)} ${safe(p.commercialSeries)} ${safe(p.productType)} ${safe(p.segment)} ${safe(p.name)} ${safe(p.category)} ${safe(p.family)} ${safe(p.phase)} ${safe(p.power)} ${safe(p.input)} ${safe(p.output)} ${safe(p.battery)} ${safe(p.application)} ${safe(p.keywords)} ${safe(p.desc)} ${safe(p.options)}`.toLowerCase();
 const categoryOk = filters.category==="all" || p.category===filters.category;
 const applicationOk = filters.application==="all" || safe(p.application).toLowerCase().includes(filters.application.toLowerCase());
 const batteryOk = filters.battery==="all" || text.includes(filters.battery.toLowerCase());
 const powerOk = filters.power==="all" || text.includes(filters.power.toLowerCase());
 const searchOk = !filters.search || text.includes(filters.search);
 return searchOk && categoryOk && applicationOk && batteryOk && powerOk;
}

function imeCatalogueItemsPerPage(){
 const w = window.innerWidth || document.documentElement.clientWidth || 1200;
 if(w <= 540) return 4;
 if(w <= 920) return 6;
 return 9;
}
function imeResetCataloguePage(){
 window.catalogueShowroomPage = 1;
}
function imeClampCataloguePage(totalPages){
 const max = Math.max(1, totalPages || 1);
 const current = parseInt(window.catalogueShowroomPage || 1, 10);
 window.catalogueShowroomPage = Math.min(Math.max(current, 1), max);
 return window.catalogueShowroomPage;
}
function renderCataloguePager(totalItems, perPage){
 const grid = document.getElementById("catalogueGrid");
 if(!grid) return;
 let pager = document.getElementById("catalogueShowroomPager");
 if(!pager){
   pager = document.createElement("div");
   pager.id = "catalogueShowroomPager";
   pager.className = "catalogue-showroom-pager";
   grid.insertAdjacentElement("afterend", pager);
 }
 const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
 const currentPage = imeClampCataloguePage(totalPages);
 if(totalItems <= perPage){
   pager.innerHTML = "";
   pager.setAttribute("hidden", "");
   return;
 }
 pager.removeAttribute("hidden");
 const prevDisabled = currentPage <= 1 ? "disabled" : "";
 const nextDisabled = currentPage >= totalPages ? "disabled" : "";
 pager.innerHTML = `
   <button type="button" class="catalogue-showroom-arrow" data-catalogue-page="prev" ${prevDisabled} aria-label="Produits précédents">◄</button>
   <span class="catalogue-showroom-current" aria-label="Page ${currentPage} sur ${totalPages}">● ${currentPage} ●</span>
   <button type="button" class="catalogue-showroom-arrow" data-catalogue-page="next" ${nextDisabled} aria-label="Produits suivants">►</button>
 `;
 pager.querySelectorAll("[data-catalogue-page]").forEach(btn=>{
   btn.addEventListener("click", function(){
     const direction = btn.getAttribute("data-catalogue-page");
     if(direction === "prev" && window.catalogueShowroomPage > 1){
       window.catalogueShowroomPage -= 1;
     }
     if(direction === "next" && window.catalogueShowroomPage < totalPages){
       window.catalogueShowroomPage += 1;
     }
     renderProducts();
     const products = document.querySelector(".catalogue-v94-products");
     if(products){
       products.scrollIntoView({behavior:"smooth", block:"start"});
     }
   });
 });
}


/* IME V539 — Badges catalogue synchronisés avec le CRM / Supabase */
const IME_CATALOGUE_STATUS_LABELS = {
  active: { fr: "", en: "" },
  new: { fr: "NOUVEAU", en: "NEW" },
  updated: { fr: "MIS À JOUR", en: "UPDATED" },
  hot: { fr: "PRODUIT PHARE", en: "HOT" },
  custom: { fr: "SUR MESURE", en: "CUSTOM" },
  on_request: { fr: "SUR DEMANDE", en: "ON REQUEST" },
  legacy: { fr: "ANCIENNE GÉNÉRATION", en: "LEGACY" },
  discontinued: { fr: "PLUS DISPONIBLE", en: "DISCONTINUED" }
};

function imeCatalogueLanguage(){
  try{
    return (localStorage.getItem("ime_lang") || document.documentElement.lang || "fr") === "en" ? "en" : "fr";
  }catch(e){
    return document.documentElement.lang === "en" ? "en" : "fr";
  }
}

function imeCatalogueBadgeHtml(product){
  const status = String(product.crmStatus || product.status || (product.isNew ? "new" : "active")).toLowerCase();
  const labels = IME_CATALOGUE_STATUS_LABELS[status] || IME_CATALOGUE_STATUS_LABELS.active;
  const label = labels[imeCatalogueLanguage()] || "";
  if(!label) return "";
  return `<span class="ime-product-status-badge ime-status-${status}">${label}</span>`;
}

async function imeSyncCatalogueBadges(){
  const config = window.IME_SUPABASE || {};
  if(!config.url || !config.anonKey) return;
  const endpoint = `${String(config.url).replace(/\/$/, "")}/rest/v1/rpc/get_public_catalogue_states`;
  try{
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      cache: "no-store"
    });
    if(!response.ok) throw new Error(`Catalogue status HTTP ${response.status}`);
    const rows = await response.json();
    const byModel = new Map();
    const bySlug = new Map();
    rows.forEach(row => {
      if(row && row.model) byModel.set(String(row.model).trim().toLowerCase(), row);
      if(row && row.slug) bySlug.set(String(row.slug).trim().toLowerCase(), row);
    });
    IME_PRODUCTS.forEach(product => {
      const model = String(product.reference || "").trim().toLowerCase();
      const slug = String(product.slug || product.reference || "").trim().toLowerCase();
      const remote = byModel.get(model) || bySlug.get(slug);
      if(remote){
        product.crmStatus = remote.status || "active";
        product.crmPublished = remote.is_published !== false;
      }
    });
    renderProducts();
  }catch(error){
    console.warn("IME catalogue badge synchronization unavailable:", error);
  }
}

function renderProducts(){
 const grid=document.getElementById("catalogueGrid"); if(!grid) return;
 const filters={
   search:(document.getElementById("searchInput")?.value||"").toLowerCase().trim(),
   category:document.getElementById("categoryFilter")?.value||"all",
   application:document.getElementById("applicationFilter")?.value||"all",
   battery:document.getElementById("batteryFilter")?.value||"all",
   power:document.getElementById("powerFilter")?.value||"all"
 };
 const filtered=IME_PRODUCTS
   .filter(p=>p.crmPublished !== false)
   .filter(p=>productMatchesSelect(p, filters));
 window.currentFilteredProducts = filtered;
 const result=document.getElementById("resultCount");
 if(result){
   result.style.visibility = 'visible';
   var target = filtered.length;
   result.textContent = target + ' PRODUIT' + (target>1?'S':'') + ' TROUVÉ' + (target>1?'S':'');
 }
 updateCatalogueIntro(filters.category);
 syncAllFiltersFromTop();
 const perPage = imeCatalogueItemsPerPage();
 const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
 const currentPage = imeClampCataloguePage(totalPages);
 const startIndex = (currentPage - 1) * perPage;
 const visibleItems = filtered.slice(startIndex, startIndex + perPage);
 const cardImages = filtered.map(p => imeProductImages(p));
 const productBlocks = [];
 visibleItems.forEach((p, localIdx) => {
   const idx = startIndex + localIdx;
   const imgs = cardImages[idx] || imeProductImages(p);
   productBlocks.push(`
  <article class="ime-product-card" onclick="openProductModal(${idx})" role="button" tabindex="0" aria-label="${p.name}">
    <div class="ime-product-gallery" data-card-idx="${idx}">
      ${imeCatalogueBadgeHtml(p)}
      ${imgs.map((src, i) => `<img
        src="${src}"
        alt="${p.name}"
        class="ime-product-slide${i===0?' active':''}"
        loading="${i===0?'eager':'lazy'}"
        onerror="this.onerror=null;this.style.display='none';"
      >`).join('')}
      <div class="ime-product-overlay">
        <div class="ime-product-actions">
          <span class="ime-product-action-primary">Voir la fiche</span>
          <span class="ime-product-action-secondary" onclick="event.stopPropagation();closeProductModal();setTimeout(()=>window.location.href='${imeQuoteUrl(p)}',80)">Devis rapide</span>
        </div>
      </div>
      <div class="ime-product-progress" style="display:${imgs.length>1?'block':'none'}">
        <div class="ime-product-progress-bar"></div>
      </div>
    </div>
    <div class="ime-product-info">
      <h3 class="ime-product-name">${p.series || p.commercialSeries || p.name}</h3>
      <p class="ime-product-title">${imeProductCategoryDisplay(p)}</p>
      ${imeProductCapacityDisplay(p) ? `<span class="ime-product-spec">${imeProductCapacityDisplay(p)}</span>` : ''}
    </div>
  </article>`);
 });
 grid.classList.remove('catalogue-showroom-switch');
 void grid.offsetWidth;
 grid.classList.add('catalogue-showroom-switch');
 grid.innerHTML = productBlocks.join("");
 grid.querySelectorAll('.ime-product-gallery').forEach(gallery => {
   const slides = gallery.querySelectorAll('.ime-product-slide');
   const bar = gallery.querySelector('.ime-product-progress-bar');
   if(slides.length <= 1) return;
   let timer = null;
   let current = 0;
   function showSlide(n){
     slides[current].classList.remove('active');
     current = (n + slides.length) % slides.length;
     slides[current].classList.add('active');
   }
   function startSlideshow(){
     current = 0;
     slides.forEach((s,i) => s.classList.toggle('active', i===0));
     if(bar){ bar.style.transition='none'; bar.style.width='0%'; }
     let step = 0;
     function tick(){
       step++;
       const pct = (step / 30) * 100;
       if(bar){ bar.style.transition='width 0.1s linear'; bar.style.width=pct+'%'; }
       if(step >= 30){
         step = 0;
         if(bar){ bar.style.transition='none'; bar.style.width='0%'; }
         showSlide(current + 1);
       }
       timer = setTimeout(tick, 60);
     }
     tick();
   }
   function stopSlideshow(){
     clearTimeout(timer);
     if(bar){ bar.style.transition='none'; bar.style.width='0%'; }
     slides.forEach((s,i) => s.classList.toggle('active', i===0));
     current = 0;
   }
   gallery.addEventListener('mouseenter', startSlideshow);
   gallery.addEventListener('mouseleave', stopSlideshow);
 });
 renderCataloguePager(filtered.length, perPage);
 const empty=document.getElementById("emptyResults");
 if(empty) empty.style.display=filtered.length ? "none" : "block";
}

document.addEventListener("DOMContentLoaded", function(){
 ensureProductModal();
 const cat=getParam("category"), search=getParam("search");
 if(cat && document.getElementById("categoryFilter")) document.getElementById("categoryFilter").value=cat;
 if(search && document.getElementById("searchInput")) document.getElementById("searchInput").value=search;
 ["searchInput","categoryFilter","applicationFilter","batteryFilter","powerFilter"].forEach(id=>{
   const el=document.getElementById(id);
   if(el){
     el.oninput = function(){ imeResetCataloguePage(); renderProducts(); };
     el.onchange = function(){ imeResetCataloguePage(); renderProducts(); };
   }
 });
 document.querySelectorAll("[data-toggle-filter]").forEach(btn=>{
   btn.addEventListener("click", function(){
     const group = btn.closest(".catalogue-v94-filter-group");
     if(!group) return;
     group.classList.toggle("is-open");
     const symbol = btn.querySelector("b");
     if(symbol) symbol.textContent = group.classList.contains("is-open") ? "−" : "+";
   });
 });
 const radioMap = [
   ["sideCategory","categoryFilter"],
   ["sideApplication","applicationFilter"],
   ["sideBatterie","batteryFilter"],
   ["sidePower","powerFilter"]
 ];
 radioMap.forEach(([name, selectId])=>{
   document.querySelectorAll(`input[name="${name}"]`).forEach(input=>{
     input.addEventListener("change", e=>{
       const select=document.getElementById(selectId);
       if(select) select.value=e.target.value;
       imeResetCataloguePage();
       renderProducts();
     });
   });
 });
 const resetTop=document.getElementById("resetFilters");
 if(resetTop) resetTop.onclick=resetCatalogueFilters;
 const resetSide=document.getElementById("resetFiltersSide");
 if(resetSide) resetSide.onclick=resetCatalogueFilters;
 let resizeTimer = null;
 window.addEventListener("resize", function(){
   clearTimeout(resizeTimer);
   resizeTimer = setTimeout(function(){ renderProducts(); }, 140);
 });
 renderProducts();
 imeSyncCatalogueBadges();
});
try{ window.IME_PRODUCTS = IME_PRODUCTS; }catch(e){}

(function(){
  document.addEventListener("DOMContentLoaded",function(){
    document.querySelectorAll(".ime-lang-switch button").forEach(function(btn){
      btn.addEventListener("click",function(){
        window.setTimeout(function(){
          renderProducts();
          const modal=document.getElementById("productModal");
          if(modal && !modal.hasAttribute("hidden") && Number.isInteger(window.__imeCurrentProductIndex)){
            openProductModal(window.__imeCurrentProductIndex);
          }
        },80);
      });
    });
  });
})();
