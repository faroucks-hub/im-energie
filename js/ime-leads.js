(function(){
  'use strict';

  var CONFIG = {
    endpoint: '',
    email: 'contact@im-energie.com',
    whatsapp: '905428911255',
    storageKey: 'ime_v389_leads_sent',
    minChars: 10,
    maxChars: 1500,
    maxFileBytes: 10 * 1024 * 1024
  };

  function clean(v){ return (v || '').toString().trim(); }
  function q(sel, root){ return (root || document).querySelector(sel); }
  function all(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function nowKey(){ return String(Date.now()); }
  // Keep only the three existing campaign codes for navigation in this tab.
  // No cookies, identifiers, external analytics or new CRM fields.
  var CAMPAIGN_KEY = 'ime_campaign_v1';
  var CAMPAIGN_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign'];
  function validCampaignValues(values){
    var safe = {};
    CAMPAIGN_FIELDS.forEach(function(key){
      var value = values && values[key];
      if(typeof value === 'string' && /^[a-z0-9_-]{1,64}$/i.test(value)) safe[key] = value;
    });
    return safe;
  }
  function campaignAttribution(){
    var query = new URLSearchParams(location.search || '');
    var tagged = CAMPAIGN_FIELDS.some(function(key){ return query.has(key); });
    var values = {};
    if(tagged){
      CAMPAIGN_FIELDS.forEach(function(key){ values[key] = query.get(key); });
      values = validCampaignValues(values);
      // A new campaign replaces the previous set; never mix campaigns.
      try {
        if(Object.keys(values).length) window.sessionStorage.setItem(CAMPAIGN_KEY, JSON.stringify(values));
        else window.sessionStorage.removeItem(CAMPAIGN_KEY);
      } catch(e) {} // Private browsing or disabled storage must not block a request.
    } else {
      try {
        values = validCampaignValues(JSON.parse(window.sessionStorage.getItem(CAMPAIGN_KEY) || '{}'));
      } catch(e) {}
    }
    return CAMPAIGN_FIELDS.filter(function(key){ return values[key]; }).map(function(key){
      return key + '=' + values[key];
    }).join(' · ');
  }
  // Capture on landing page even if the visitor goes elsewhere before contacting us.
  // A missing URLSearchParams/storage implementation must never block lead intake.
  function safeCampaignAttribution(){
    try { return campaignAttribution(); } catch(e) { return ''; }
  }
  safeCampaignAttribution();

  function charCount(value){
    return clean(value).length;
  }
  function messageCharError(value){
    var count = charCount(value);
    if(count < CONFIG.minChars){
      return 'Votre message doit contenir au minimum ' + CONFIG.minChars + ' caractères. Actuellement : ' + count + ' caractères.';
    }
    if(count > CONFIG.maxChars){
      return 'Votre message contient ' + count + ' caractères. La limite autorisée est de ' + CONFIG.maxChars + ' caractères.';
    }
    return '';
  }

  function getLabelValue(form, labelText){
    var value = '';
    all('label', form).some(function(label){
      var txt = clean(label.textContent).toLowerCase();
      if(txt.indexOf(labelText.toLowerCase()) !== -1){
        var field = q('input, select, textarea', label);
        if(field){ value = clean(field.value); return true; }
      }
      return false;
    });
    return value;
  }

  function formData(form){
    var phoneCode = q('.contact-premium-phone-code', form);
    var phone = q('input[name="phone"]', form);
    var message = q('#contactMessage, textarea[name="message"], textarea', form);
    var fileInput = q('#fileAttachment, input[type="file"]', form);
    return {
      source: 'Contact Form',
      name: clean(q('input[name="name"]', form)?.value) || getLabelValue(form, 'Nom'),
      company: clean(q('input[name="company"]', form)?.value) || getLabelValue(form, 'Société'),
      email: clean(q('input[name="email"]', form)?.value) || getLabelValue(form, 'Email'),
      phone_local: clean(phone && phone.value),
      phone: phone && clean(phone.value) ? [clean(phoneCode && phoneCode.value), clean(phone.value)].filter(Boolean).join(' ') : '',
      country: clean(q('select[name="country"]', form)?.value) || getLabelValue(form, 'Pays'),
      project_type: clean(q('select[name="project_type"]', form)?.value) || getLabelValue(form, 'Type de projet'),
      message: clean(message && message.value),
      page: location.href,
      website: clean(q('input[name="website"]', form)?.value),
      attachments: fileInput && fileInput.files ? Array.prototype.slice.call(fileInput.files) : [],
      attachment: fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null
    };
  }

  function buildMailto(data){
    var subject = encodeURIComponent('Nouveau message IM Energie - ' + (data.project_type || data.source || 'Site'));
    var body = encodeURIComponent(
      'Bonjour,\n\n' +
      'Nouveau message depuis le site IM Energie.\n\n' +
      'Nom : ' + (data.name || '') + '\n' +
      'Société : ' + (data.company || '') + '\n' +
      'Email : ' + (data.email || '') + '\n' +
      'Téléphone : ' + (data.phone || '') + '\n' +
      'Pays : ' + (data.country || '') + '\n' +
      'Type de projet : ' + (data.project_type || '') + '\n\n' +
      'Message :\n' + (data.message || '') + '\n\n' +
      'Page : ' + location.href
    );
    return 'mailto:' + CONFIG.email + '?subject=' + subject + '&body=' + body;
  }

  function buildWhatsapp(data){
    var txt = 'Bonjour IM Energie,%0A%0A' +
      'Nouvelle demande depuis le site.%0A%0A' +
      'Nom: ' + encodeURIComponent(data.name || '') + '%0A' +
      'Société: ' + encodeURIComponent(data.company || '') + '%0A' +
      'Email: ' + encodeURIComponent(data.email || '') + '%0A' +
      'Téléphone: ' + encodeURIComponent(data.phone || '') + '%0A' +
      'Pays: ' + encodeURIComponent(data.country || '') + '%0A' +
      'Type: ' + encodeURIComponent(data.project_type || '') + '%0A%0A' +
      encodeURIComponent(data.message || '');
    return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + txt;
  }

  function isValidEmail(value){
    value = clean(value);
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function phoneDigits(value){
    return clean(value).replace(/\s/g, '');
  }

  function isValidPhoneLocal(value){
    value = clean(value);
    if(!value) return false;
    if(!/^[0-9 ]+$/.test(value)) return false;
    var digits = phoneDigits(value);
    return digits.length >= 8 && digits.length <= 15;
  }

  function validate(data){
    if(!data.name) return 'Veuillez renseigner votre nom complet.';
    if(!data.company) return 'Veuillez renseigner le nom de votre société.';
    if(!data.email) return 'Veuillez renseigner votre adresse email.';
    if(!isValidEmail(data.email)) return 'Veuillez saisir une adresse e-mail valide.';
    if(data.phone_local && !isValidPhoneLocal(data.phone_local)) return 'Veuillez saisir un numéro de téléphone valide : chiffres et espaces uniquement, entre 8 et 15 chiffres.';
    if(!data.message) return 'Veuillez décrire votre demande.';
    var charError = messageCharError(data.message);
    if(charError) return charError;
    if(data.attachments && data.attachments.length){
      for(var i=0;i<data.attachments.length;i++){
        if(data.attachments[i].size > CONFIG.maxFileBytes){
          return 'Le fichier joint « ' + data.attachments[i].name + ' » dépasse la limite autorisée de 10 Mo.';
        }
      }
    }
    return '';
  }

  function setStatus(form, message, ok){
    var box = q('[data-ime-lead-status]', form);
    if(!box){
      box = document.createElement('div');
      box.setAttribute('data-ime-lead-status','1');
      var row = q('.contact-v116-submit-row', form) || form;
      row.parentNode.insertBefore(box, row.nextSibling);
    }
    box.className = ok ? 'ime-lead-status ime-lead-status-ok' : 'ime-lead-status ime-lead-status-error';
    box.setAttribute('role', ok ? 'status' : 'alert');
    box.textContent = message;
  }


  function setupMessageLimit(form){
    var ta = q('#contactMessage, textarea[name="message"], textarea', form);
    if(!ta || ta.getAttribute('data-ime-char-limit-bound') === '1') return;
    ta.setAttribute('data-ime-char-limit-bound','1');
    ta.setAttribute('data-max-chars', String(CONFIG.maxChars));
    ta.setAttribute('aria-describedby', 'imeMessageCharCounter');

    var counter = document.createElement('div');
    counter.id = 'imeMessageCharCounter';
    counter.className = 'ime-message-char-counter';
    counter.style.marginTop = '8px';
    counter.style.fontSize = '12px';
    counter.style.lineHeight = '1.35';
    counter.style.color = '#ffffff';
    ta.parentNode.insertBefore(counter, ta.nextSibling);

    function update(){
      var count = charCount(ta.value);
      counter.textContent = count + ' / ' + CONFIG.maxChars + ' caractères maximum — minimum ' + CONFIG.minChars + ' caractères';
      if(count > CONFIG.maxChars){
        counter.style.color = '#fecaca';
        ta.setCustomValidity('Votre message dépasse la limite de ' + CONFIG.maxChars + ' caractères.');
      } else if(count > 0 && count < CONFIG.minChars){
        counter.style.color = '#ffffff';
        ta.setCustomValidity('Votre message doit contenir au minimum ' + CONFIG.minChars + ' caractères.');
      } else {
        counter.style.color = '#ffffff';
        ta.setCustomValidity('');
      }
    }
    ta.addEventListener('input', update);
    update();
  }

  function supabasePayload(data){
    var message = data.message || '';
    // 3b-2b-ii : bloc conseiller en tête du message (besoin / famille / précision / note).
    if(clean(data.besoin || '')){
      var bloc = 'Besoin : ' + clean(data.besoin) + '\n';
      bloc += 'Famille : ' + (clean(data.famille || '') || 'à confirmer par expert') + '\n';
      if(clean(data.precision || '')) bloc += 'Précision : ' + clean(data.precision) + '\n';
      if(!clean(data.famille || '') && clean(data.famille_reason || '')) bloc += 'Note : ' + clean(data.famille_reason) + '\n';
      message = bloc + '\n' + message;
    }
    if(data.attachments && data.attachments.length){
      message += '\n\nFichiers joints sélectionnés sur le site :';
      data.attachments.forEach(function(file){
        message += '\n- ' + file.name + ' (' + Math.round(file.size / 1024 / 1024) + ' MB)';
      });
      message += '\nNote : les fichiers ne sont pas uploadés dans Supabase tant qu’un bucket Storage n’est pas configuré.';
    }
    if(data.attachment_paths && data.attachment_paths.length){
      message += '\n\nDocuments privés associés à la demande :';
      data.attachment_paths.forEach(function(item){ message += '\n- ' + item.name + ' [' + item.path + ']'; });
    }
    return {
      // V500-SEC : champs BRUTS, sans repli. Le serveur (submit_lead) décide.
      // Les anciens fallbacks ('Visiteur site' / 'Non renseigné' /
      // 'website-lead@im-energie.com') faisaient passer des leads vides : SUPPRIMÉS.
      full_name: clean(data.name),
      company: clean(data.company),
      email: clean(data.email),
      phone: clean(data.phone),
      country: clean(data.country),
      message: ((data.project_type ? ('Type de projet : ' + data.project_type + '\n\n') : '') + message),
      besoin: clean(data.besoin || ''),
      famille: clean(data.famille || ''),   // vide si escalade/incertitude → serveur calcule 'pending'
      source: data.source === 'Lancinet' ? 'lancinet' : 'website',
      lead_type: clean(data.lead_type || data.project_type),
      website: clean(data.website)   // honeypot : doit rester vide, jugé serveur
      // 'score' jamais transmis (recalculé serveur). 'status' fixé serveur ('new').
    };
  }

  async function postLead(data){
    var supabaseConfig = window.IME_SUPABASE || {};
    if(!supabaseConfig.url || !supabaseConfig.anonKey){
      throw new Error('Configuration Supabase manquante.');
    }
    // V500-SEC : plus d'insertion directe dans la table. On appelle la fonction
    // submit_lead() qui valide / déduplique / score CÔTÉ SERVEUR. Le rôle anon
    // n'a plus (après le verrou SQL) que le droit d'EXÉCUTER cette fonction.
    var endpoint = supabaseConfig.url.replace(/\/$/, '') + '/rest/v1/rpc/submit_lead';
    var response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseConfig.anonKey,
        'Authorization': 'Bearer ' + supabaseConfig.anonKey
      },
      body: JSON.stringify({ p: supabasePayload(data) })   // PostgREST RPC : argument nommé 'p'
    });
    var json = null;
    try { json = await response.json(); } catch(e) {}
    if(!response.ok){
      var msg = (json && (json.message || json.details || json.hint || json.error)) || ('submit_lead impossible. HTTP ' + response.status);
      throw new Error(msg);
    }
    // json attendu : { status:'ok'|'duplicate'|'rejected', reason?, score? }
    if (!json || (json.status !== 'ok' && json.status !== 'duplicate')) {
      throw new Error(json && json.status === 'rejected'
        ? 'Lead refusé (' + (json.reason || 'invalide') + ').'
        : 'Confirmation du CRM manquante.');
    }
    return json;
  }

  async function uploadLancinetAttachments(files, reference){
    if(!files || !files.length) return [];
    if(files.length > 3) throw new Error('Vous pouvez joindre au maximum 3 documents.');
    var totalBytes = Array.prototype.reduce.call(files, function(sum, file){ return sum + Number(file.size || 0); }, 0);
    if(totalBytes > 30 * 1024 * 1024) throw new Error('La taille totale des documents ne peut pas dépasser 30 Mo.');
    var supabaseConfig = window.IME_SUPABASE || {};
    if(!supabaseConfig.url || !supabaseConfig.anonKey) throw new Error('Configuration Supabase manquante.');
    var uploaded = [];
    for(var i=0;i<files.length;i++){
      var file = files[i];
      if(file.size > 10 * 1024 * 1024) throw new Error('Le document « ' + file.name + ' » dépasse 10 Mo.');
      var form = new FormData(); form.append('file', file); form.append('lead_reference', reference);
      var response = await fetch(supabaseConfig.url.replace(/\/$/, '') + '/functions/v1/lancinet-attachment', {
        method:'POST', headers:{ 'apikey':supabaseConfig.anonKey, 'Authorization':'Bearer ' + supabaseConfig.anonKey }, body:form
      });
      var payload = null; try { payload = await response.json(); } catch(e) {}
      if(!response.ok || !payload || !payload.path) throw new Error((payload && payload.error) || 'Téléversement impossible.');
      uploaded.push({ name:file.name, path:payload.path });
    }
    return uploaded;
  }

  function bindContactForm(){
    var form = q('.contact-v116-form');
    if(!form || form.getAttribute('data-ime-leads-bound') === '1') return;
    form.setAttribute('data-ime-leads-bound','1');

    // Add names without changing the visual design.
    var inputs = all('input', form);
    if(inputs[0] && !inputs[0].name) inputs[0].name = 'name';
    if(inputs[1] && !inputs[1].name) inputs[1].name = 'company';
    if(inputs[2] && !inputs[2].name) inputs[2].name = 'email';
    if(inputs[0]) inputs[0].required = true;
    if(inputs[1]) inputs[1].required = true;
    if(inputs[2]) inputs[2].required = true;
    if(inputs[2]) inputs[2].type = 'email';
    var selects = all('select', form);
    // selects[0] is phone code. Next selects are country and project type.
    if(selects[1] && !selects[1].name) selects[1].name = 'country';
    if(selects[2] && !selects[2].name) selects[2].name = 'project_type';
    var emailInput = q('input[name="email"]', form);
    if(emailInput){
      emailInput.required = true;
      emailInput.type = 'email';
      emailInput.autocomplete = 'email';
      emailInput.addEventListener('input', function(){
        emailInput.setCustomValidity(isValidEmail(emailInput.value) || !clean(emailInput.value) ? '' : 'Veuillez saisir une adresse e-mail valide.');
      });
      emailInput.addEventListener('blur', function(){
        emailInput.setCustomValidity(isValidEmail(emailInput.value) || !clean(emailInput.value) ? '' : 'Veuillez saisir une adresse e-mail valide.');
      });
    }
    var phoneInput = q('input[name="phone"]', form);
    if(phoneInput){
      phoneInput.minLength = 8;
      phoneInput.maxLength = 20;
      phoneInput.inputMode = 'numeric';
      phoneInput.setAttribute('pattern', '[0-9 ]{8,20}');
      phoneInput.autocomplete = 'tel-national';
      phoneInput.addEventListener('input', function(){
        var before = phoneInput.value;
        var after = before.replace(/[^0-9 ]/g, '').replace(/\s{2,}/g, ' ');
        if(before !== after) phoneInput.value = after;
        phoneInput.setCustomValidity(isValidPhoneLocal(phoneInput.value) || !clean(phoneInput.value) ? '' : 'Veuillez saisir un numéro valide : chiffres et espaces uniquement, entre 8 et 15 chiffres.');
      });
      phoneInput.addEventListener('blur', function(){
        phoneInput.value = phoneInput.value.replace(/\s{2,}/g, ' ').trim();
        phoneInput.setCustomValidity(isValidPhoneLocal(phoneInput.value) || !clean(phoneInput.value) ? '' : 'Veuillez saisir un numéro valide : chiffres et espaces uniquement, entre 8 et 15 chiffres.');
      });
    }
    var ta = q('#contactMessage, textarea', form);
    if(ta && !ta.name) ta.name = 'message';
    if(ta){ ta.required = true; ta.minLength = CONFIG.minChars; ta.maxLength = CONFIG.maxChars; }
    setupMessageLimit(form);
    var fileInput = q('#fileAttachment, input[type="file"]', form);
    if(fileInput){
      fileInput.setAttribute('data-max-file-size', String(CONFIG.maxFileBytes));
      fileInput.multiple = true;
      var selectedFiles = [];
      form.addEventListener('reset', function(){ selectedFiles = []; });
      var label = q('#fileLabel', form) || q('#fileLabel');
      var list = q('#fileAttachmentList', form);
      var uploadLabel = q('label[for="fileAttachment"]', form);
      if(uploadLabel && uploadLabel.getAttribute('data-ime-file-click-bound') !== '1'){
        uploadLabel.setAttribute('data-ime-file-click-bound','1');
        uploadLabel.addEventListener('click', function(ev){
          ev.preventDefault();
          fileInput.click();
        });
      }

      function syncFileInput(){
        if(window.DataTransfer){
          var dt = new DataTransfer();
          selectedFiles.forEach(function(file){ dt.items.add(file); });
          fileInput.files = dt.files;
        }
      }
      function fileSize(file){
        var mb = file.size / 1024 / 1024;
        return (mb >= 1 ? mb.toFixed(mb >= 10 ? 0 : 1) + ' MB' : Math.max(1, Math.round(file.size / 1024)) + ' KB');
      }
      function renderFiles(){
        if(label) label.textContent = 'Ajouter vos fichiers';
        if(!list) return;
        list.innerHTML = '';
        if(!selectedFiles.length){
          var empty = document.createElement('div');
          empty.className = 'contact-upload-empty';
          empty.textContent = '';
          list.appendChild(empty);
          fileInput.setCustomValidity('');
          return;
        }
        selectedFiles.forEach(function(file, index){
          var item = document.createElement('div');
          item.className = 'contact-upload-item';
          item.innerHTML = '<span class="contact-upload-file-name">' + file.name + '</span>';
          var remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'contact-upload-remove';
          remove.setAttribute('aria-label','Supprimer ' + file.name);
          remove.textContent = '×';
          remove.addEventListener('click', function(){
            selectedFiles.splice(index, 1);
            syncFileInput();
            renderFiles();
          });
          item.appendChild(remove);
          list.appendChild(item);
        });
      }
      fileInput.addEventListener('change', function(){
        var incoming = Array.prototype.slice.call(fileInput.files || []);
        incoming.forEach(function(file){
          var exists = selectedFiles.some(function(f){ return f.name === file.name && f.size === file.size && f.lastModified === file.lastModified; });
          if(!exists) selectedFiles.push(file);
        });
        var invalid = selectedFiles.find(function(file){ return file.size > CONFIG.maxFileBytes; });
        if(invalid){
          selectedFiles = selectedFiles.filter(function(file){ return file.size <= CONFIG.maxFileBytes; });
          syncFileInput();
          fileInput.setCustomValidity('Le fichier joint « ' + invalid.name + ' » dépasse la limite autorisée de 10 Mo.');
        } else {
          syncFileInput();
          fileInput.setCustomValidity('');
        }
        renderFiles();
      });
      renderFiles();
    }

    var hp = document.createElement('input');
    hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off';
    hp.style.position = 'absolute'; hp.style.left = '-9999px'; hp.style.opacity = '0';
    form.appendChild(hp);

    var sending = false;
    form.addEventListener('submit', async function(e){
      e.preventDefault();
      if(sending) return;
      var data = formData(form);
      var error = validate(data);
      if(error){
        var emailInput = q('input[name="email"]', form);
        var phoneInput = q('input[name="phone"]', form);
        if(emailInput) emailInput.setCustomValidity(!data.email || isValidEmail(data.email) ? '' : 'Veuillez saisir une adresse e-mail valide.');
        if(phoneInput) phoneInput.setCustomValidity(!data.phone_local || isValidPhoneLocal(data.phone_local) ? '' : 'Veuillez saisir un numéro valide : chiffres et espaces uniquement, entre 8 et 15 chiffres.');
        setStatus(form, error, false);
        if(form.reportValidity) form.reportValidity();
        return;
      }
      var btn = q('button[type="submit"]', form);
      var old = btn ? btn.innerHTML : '';
      var english = document.documentElement.lang === 'en';
      if(btn){ btn.disabled = true; btn.textContent = english ? 'Sending…' : 'Envoi en cours…'; }
      sending = true;
      try{
        var reference = window.crypto.randomUUID();
        var attribution = safeCampaignAttribution();
        data.attachment_paths = await uploadLancinetAttachments(data.attachments, reference);
        data.attachments = [];
        data.message += '\n\nRéférence de demande : ' + reference;
        if(attribution) data.message += '\nCampagne : ' + attribution;
        var result = await postLead(data);
        var confirmation = english ? '✓ Your request was sent.' : '✓ Votre demande a bien été envoyée.';
        var receipt = result.status === 'ok'
          ? (english ? 'Reference: ' : 'Référence : ') + reference
          : (english ? 'This request has already been recorded.' : 'Cette demande a déjà été enregistrée.');
        setStatus(form, confirmation + '\n' + receipt, true);
        form.reset();
        var fileLabel = q('#fileLabel'); if(fileLabel) fileLabel.textContent = 'Ajouter vos fichiers';
        var fileList = q('#fileAttachmentList'); if(fileList) fileList.innerHTML = '<div class="contact-upload-empty"></div>';
        var fi = q('#fileAttachment'); if(fi) fi.value = '';
      }catch(err){
        setStatus(form, english
          ? 'Your request could not be sent. Please try again or contact contact@im-energie.com.'
          : 'L’envoi a échoué. Vous pouvez réessayer, ou contacter contact@im-energie.com.', false);
      }finally{
        sending = false;
        if(btn){ btn.disabled = false; btn.innerHTML = old; }
      }
    });
  }

  function isQualifiedLancinet(text){
    // V420: Lancinet conversations are no longer pushed to CRM from single messages.
    // A CRM lead must come from a qualified conversation snapshot only.
    return false;
  }

  function isUsableLancinetLead(data){
    if(!data) return false;
    // Lead CONSEILLER : besoin + contact complet + (famille OU famille_note) → bypass du score.
    var advisor = clean(data.besoin || '') && clean(data.company) && clean(data.name) && isValidEmail(data.email || '') && (clean(data.famille || '') || clean(data.famille_note || ''));
    if(advisor) return true;
    // Lead LEGACY : ancien critère (score >= 70) conservé.
    var score = Number(data.score || 0);
    return score >= 70 && clean(data.company) && clean(data.name) && isValidEmail(data.email || '');
  }

  async function captureLancinetMessage(userMessage, assistantReply, attachments){
    // V420: prevent CRM pollution from greetings, simple clicks, unclear/off-topic text,
    // or early qualification fragments. Store only qualified, usable Lancinet snapshots.
    var snapshot = window.LancinetIA && typeof window.LancinetIA.getLeadSnapshot === 'function'
      ? window.LancinetIA.getLeadSnapshot()
      : null;
    if(!isUsableLancinetLead(snapshot)) return { ok:false, reason:'incomplete' };
    var reference = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ('lan-' + Date.now() + '-' + Math.random().toString(36).slice(2));
    var attachmentPaths = await uploadLancinetAttachments(attachments || [], reference);
    var data = {
      source: 'Lancinet',
      name: clean(snapshot.name),
      company: clean(snapshot.company),
      email: clean(snapshot.email),
      phone: clean(snapshot.phone),
      country: clean(snapshot.country),
      project_type: clean(snapshot.lead_type || snapshot.project_type || 'Lancinet Qualified Lead'),
      message: 'Lead Score: ' + String(snapshot.score || '') + '/100\n\n' + clean(snapshot.message || ''),
      besoin: clean(snapshot.besoin),
      famille: clean(snapshot.famille),
      precision: clean(snapshot.precision),
      famille_note: clean(snapshot.famille_note),
      famille_reason: clean(snapshot.famille_reason),
      page: location.href,
      website: ''
    };
    data.attachment_paths = attachmentPaths;
    data.message += '\n\nRéférence de demande : ' + reference;
    var attribution = safeCampaignAttribution();
    if(attribution) data.message += '\nCampagne : ' + attribution;
    try {
      var res = await postLead(data);
      if(res && res.status === 'duplicate') return { ok:true, duplicate:true };
      return { ok:true, result:res, reference:reference, attachments:attachmentPaths };
    } catch(e) {
      // V500-SEC : ne plus AVALER l'erreur en silence. Au minimum, journaliser.
      console.warn('[IM Energie CRM] Échec d’envoi du lead Lancinet :', e && e.message);
      return { ok:false, error:e && e.message };
    }
  }

  window.IMELeadCapture = {
    send: postLead,
    captureLancinetMessage: captureLancinetMessage,
    whatsappUrl: buildWhatsapp,
    mailtoUrl: buildMailto
  };

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindContactForm);
  else bindContactForm();
})();
