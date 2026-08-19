(function () {
  "use strict";

  const INDEX = [
    {type:"Produit",title:"UPS industriel",titleEn:"Industrial UPS",url:"catalogue.html?category=ups",description:"PLI Series · 10–800 kVA",keywords:"ups onduleur industrial industriel pli double conversion"},
    {type:"Produit",title:"Redresseurs et chargeurs",titleEn:"Rectifiers and battery chargers",url:"catalogue.html?category=rectifier",description:"SD Series · 24–220 VDC · 20–500 A",keywords:"rectifier redresseur charger chargeur dc batterie"},
    {type:"Produit",title:"Onduleurs industriels",titleEn:"Industrial inverters",url:"catalogue.html?category=inverter",description:"INVERTA Series · 1–500 kVA",keywords:"inverter onduleur dc ac industrial"},
    {type:"Produit",title:"Convertisseurs de fréquence",titleEn:"Frequency converters",url:"catalogue.html?category=fc",description:"FC Series · 10–500 kVA · 50/60 Hz",keywords:"frequency converter convertisseur frequence 50hz 60hz 400hz"},
    {type:"Produit",title:"Commutateurs statiques",titleEn:"Static transfer switches",url:"catalogue.html?category=transfer",description:"STS Series · 10–400 kVA",keywords:"sts ats static transfer switch commutateur"},
    {type:"Produit",title:"Régulateurs de tension",titleEn:"Voltage regulators",url:"catalogue.html?category=avr",description:"SVR / OVR Series · 1–3000 kVA",keywords:"voltage regulator avr stabilizer stabilisateur tension"},
    {type:"Produit",title:"Convertisseurs DC-DC",titleEn:"DC-DC converters",url:"catalogue.html?category=dcdc",description:"1–100 kW · 24–220 VDC",keywords:"dc dc converter convertisseur dcdc"},
    {type:"Produit",title:"UPS modulaire",titleEn:"Modular UPS",url:"catalogue.html?category=ups&search=SDM",description:"SDM Series · 25–600 kW",keywords:"modular modulaire ups sdm scalable"},
    {type:"Produit",title:"UPS rack",titleEn:"Rack UPS",url:"catalogue.html?category=ups&search=Rack",description:"Rack Series · 1–40 kVA",keywords:"rack ups telecom data center"},
    {type:"Produit",title:"UPS haute fréquence",titleEn:"High-frequency UPS",url:"catalogue.html?category=hfups",description:"DTL / DTH Series · 3–800 kVA",keywords:"high frequency haute frequence ups dtl dth"},
    {type:"Produit",title:"Stockage d’énergie",titleEn:"Energy storage",url:"catalogue.html?category=bess",description:"eLite Series · Solaire hybride et backup",keywords:"bess energy storage stockage energie battery solaire"},
    {type:"Produit",title:"Onduleurs solaires",titleEn:"Solar inverters",url:"catalogue.html?category=solar",description:"G Series · 3–10 kW",keywords:"solar solaire inverter onduleur mppt off grid"},
    {type:"Secteur",title:"Oil & Gas",url:"catalogue.html?search=Oil%20%26%20Gas",description:"Continuité et conversion d’énergie",keywords:"oil gas petroleum refinery offshore"},
    {type:"Secteur",title:"Data Centers",url:"catalogue.html?search=Data%20Centers",description:"UPS, STS et architectures critiques",keywords:"data center datacenter ups sts"},
    {type:"Secteur",title:"Télécoms",titleEn:"Telecoms",url:"catalogue.html?search=Telecom",description:"Systèmes DC et autonomie batteries",descriptionEn:"DC systems and battery autonomy",keywords:"telecom telecommunications rectifier 48v dc"},
    {type:"Secteur",title:"Utilities",url:"catalogue.html?search=Utilities",description:"Sous-stations, centrales et réseaux",descriptionEn:"Substations, power plants and networks",keywords:"utilities substation power plant"},
    {type:"Secteur",title:"Marine",url:"catalogue.html?search=Marine",description:"Conversion et alimentation critique",descriptionEn:"Conversion and critical power",keywords:"marine ship vessel frequency converter"},
    {type:"Projet",title:"UPS industriel 500 kVA – Installation critique",titleEn:"500 kVA industrial UPS – Critical facility",url:"projects.html?case=0",description:"Industrie · 3 × 400 VAC · 12 pulses",descriptionEn:"Industry · 3 × 400 VAC · 12-pulse",keywords:"ups project projet industrie industrial 500 kva 400 vac 12 pulses thyristor 480 vdc"},
    {type:"Projet",title:"Redresseur modulaire 110 VDC",titleEn:"110 VDC modular rectifier system",url:"projects.html?case=1",description:"320 A installés · 280 A en N+1",descriptionEn:"320 A installed · 280 A in N+1",keywords:"rectifier redresseur modular modulaire 110 vdc 320 280 n+1 alpha opzv battery batterie"},
    {type:"Projet",title:"Redresseurs industriels 110/125 VDC",titleEn:"110/125 VDC industrial rectifiers",url:"projects.html?case=2",description:"12 unités · 15 à 100 A · 3 200 m",descriptionEn:"12 units · 15 to 100 A · 3,200 m",keywords:"rectifier redresseur charger chargeur 110 125 vdc 15 100 amp 3200 altitude iec 61850 rs485"},
    {type:"Projet",title:"Tableau de distribution 24 VDC – 1 000 A",titleEn:"24 VDC – 1,000 A distribution board",url:"projects.html?case=3",description:"Industrie · 24 VDC · 1 000 A",descriptionEn:"Industry · 24 VDC · 1,000 A",keywords:"dc distribution tableau board 24 vdc 1000 a mccb battery rectifier redresseur"},
    {type:"Page",title:"Catalogue technique",titleEn:"Technical catalogue",url:"catalogue.html",description:"Produits, séries et fiches techniques",descriptionEn:"Products, series and technical datasheets",keywords:"catalogue catalog product produit datasheet fiche"},
    {type:"Page",title:"Profil d’entreprise",titleEn:"Company profile",url:"index.html#credibility",description:"Présentation officielle d’IM Energie",descriptionEn:"Official IM Energie presentation",keywords:"company profile profil entreprise ime"},
    {type:"Page",title:"Expertise",url:"expertise.html",description:"Coordination et accompagnement projet",descriptionEn:"Project coordination and support",keywords:"expertise coordination documentation support"},
    {type:"Page",title:"Contact",url:"contact.html#contact-form",description:"Devis et transmission de cahier des charges",descriptionEn:"Quotation and specification submission",keywords:"contact quote devis request demande"}
  ];

  const COPY = {
    fr:{placeholder:"Rechercher une solution, un secteur ou un projet…",empty:"Aucun résultat pertinent",expert:"Décrire mon besoin à Lancinet",types:{Produit:"Produit",Secteur:"Secteur",Projet:"Projet accompagné",Page:"Navigation"}},
    en:{placeholder:"Search for a solution, sector or project…",empty:"No relevant result",expert:"Describe my requirement to Lancinet",types:{Produit:"Product",Secteur:"Sector",Projet:"Supported project",Page:"Navigation"}}
  };

  function lang(){
    try{return (localStorage.getItem("ime_lang")||document.documentElement.lang||"fr")==="en"?"en":"fr";}
    catch(error){return"fr";}
  }
  function normalize(value){
    return String(value||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim();
  }
  function score(item,query){
    const terms=normalize(query).split(" ").filter(Boolean);
    const title=normalize([item.title,item.titleEn].filter(Boolean).join(" "));
    const detail=normalize([item.description,item.descriptionEn,item.keywords].filter(Boolean).join(" "));
    let total=0;
    terms.forEach(function(term){
      if(title===term)total+=20;
      else if(title.indexOf(term)!==-1)total+=10;
      if(detail.indexOf(term)!==-1)total+=3;
    });
    return total;
  }
  function placePanel(toggle,panel){
    const rect=toggle.getBoundingClientRect();
    const width=Math.min(390,window.innerWidth-20);
    const left=Math.max(10,Math.min(window.innerWidth-width-10,rect.right-width));
    panel.style.width=width+"px";
    panel.style.left=left+"px";
    panel.style.top=(rect.bottom+10)+"px";
  }
  function bindSearch(){
    const toggle=document.querySelector(".ime-search-toggle");
    const modal=document.querySelector(".ime-global-search");
    const panel=modal&&modal.querySelector(".ime-global-search-panel");
    const input=document.getElementById("imeGlobalSearchInput");
    const results=document.getElementById("imeGlobalSearchResults");
    const backdrop=modal&&modal.querySelector(".ime-global-search-backdrop");
    const close=modal&&modal.querySelector(".ime-search-close");
    const inputIcon=modal&&modal.querySelector(".ime-global-search-input > span");
    if(!toggle||!modal||!panel||!input||!results)return;

    const icon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.7-3.7"></path></svg>';
    toggle.innerHTML=icon;
    if(inputIcon)inputIcon.remove();

    function clearResults(){
      results.innerHTML="";
      results.hidden=true;
      panel.classList.remove("has-results");
    }
    function closeSearch(){
      modal.hidden=true;
      toggle.setAttribute("aria-expanded","false");
      input.value="";
      clearResults();
    }
    function openSearch(){
      input.placeholder=COPY[lang()].placeholder;
      modal.hidden=false;
      toggle.setAttribute("aria-expanded","true");
      placePanel(toggle,panel);
      clearResults();
      window.setTimeout(function(){input.focus();},30);
    }
    function render(query){
      if(normalize(query).length<2){clearResults();return;}
      const current=lang(),copy=COPY[current];
      const matches=INDEX.map(function(item){return{item:item,score:score(item,query)};})
        .filter(function(entry){return entry.score>0;})
        .sort(function(a,b){return b.score-a.score||a.item.title.localeCompare(b.item.title);})
        .slice(0,5);
      results.hidden=false;
      panel.classList.add("has-results");
      if(!matches.length){
        results.innerHTML='<div class="ime-search-compact-empty"><span>'+copy.empty+'</span><button type="button" data-search-expert>'+copy.expert+'</button></div>';
        results.querySelector("[data-search-expert]").addEventListener("click",function(){
          closeSearch();
          const lancinet=document.querySelector(".ime-ai-toggle");
          if(lancinet)lancinet.click();else window.location.href="contact.html#contact-form";
        });
        return;
      }
      results.innerHTML=matches.map(function(entry){
        const item=entry.item;
        const title=current==="en"?(item.titleEn||item.title):item.title;
        const description=current==="en"?(item.descriptionEn||item.description):item.description;
        return '<a class="ime-search-compact-result" href="'+item.url+'"><span><small>'+copy.types[item.type]+'</small><strong>'+title+'</strong><em>'+description+'</em></span><b>→</b></a>';
      }).join("");
    }

    toggle.addEventListener("click",function(){if(modal.hidden)openSearch();else closeSearch();});
    if(backdrop)backdrop.addEventListener("click",closeSearch);
    if(close)close.style.display="none";
    input.addEventListener("input",function(event){render(event.target.value);});
    input.addEventListener("keydown",function(event){
      if(event.key==="Enter"){
        const first=results.querySelector(".ime-search-compact-result");
        if(first)window.location.href=first.getAttribute("href");
      }
    });
    window.addEventListener("resize",function(){if(!modal.hidden)placePanel(toggle,panel);});
    window.addEventListener("scroll",function(){if(!modal.hidden)placePanel(toggle,panel);},{passive:true});
    document.addEventListener("keydown",function(event){
      if(event.key==="Escape"&&!modal.hidden)closeSearch();
      if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();openSearch();}
    });
  }
  document.addEventListener("DOMContentLoaded",bindSearch);
})();
