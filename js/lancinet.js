(function (root) {
  "use strict";

  var scriptUrl = document.currentScript && document.currentScript.src;
  var ROBOT_IMAGE_URL = scriptUrl
    ? new URL("../content/commun/images/lancinet/lancinet-robot.webp", scriptUrl).href
    : "content/commun/images/lancinet/lancinet-robot.webp";
  var CONFIG = root.LANCINET_CONFIG;
  var widgets = Array.prototype.slice.call(document.querySelectorAll("[data-ime-ai-widget]"));
  if (!CONFIG || !root.LancinetEngine || !widgets.length) return;

  widgets.forEach(function (widget) {
    var oldBubble = widget.querySelector(".lancinet-ai-message");
    if (oldBubble) oldBubble.remove();
    Array.prototype.forEach.call(widget.querySelectorAll(".lancinet-robot-head-img, .lancinet-panel-robot-img"), function (image) { image.src = ROBOT_IMAGE_URL; });
    var toggle = widget.querySelector(".ime-ai-toggle");
    toggle.dataset.tooltip = document.documentElement.lang === "en" ? "Need help?" : "Besoin d’aide ?";
    if (!toggle.querySelector(".lancinet-unread")) {
      var unread = document.createElement("span"); unread.className = "lancinet-unread"; unread.setAttribute("aria-hidden", "true"); toggle.appendChild(unread);
    }
  });

  function read() {
    try { var saved = JSON.parse(sessionStorage.getItem(CONFIG.sessionKey) || "null"); return saved && Date.now() - saved.updatedAt < CONFIG.sessionLifetimeMs ? saved : null; }
    catch (_) { return null; }
  }
  var engine = new root.LancinetEngine(read());
  var pendingAttachments = [];
  function save() { try { sessionStorage.setItem(CONFIG.sessionKey, JSON.stringify(engine.state)); } catch (_) {} }
  function text(value) { return String(value || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
  function copy() { return engine.copy(); }
  function imagePath() { return ROBOT_IMAGE_URL; }
  var unreadKey = CONFIG.sessionKey + "_unread";
  function setUnread(active) {
    widgets.forEach(function (w) {
      w.classList.toggle("has-unread", active);
      var button = w.querySelector(".ime-ai-toggle");
      button.setAttribute("aria-label", active ? (document.documentElement.lang === "en" ? "Open Lancinet — unread message" : "Ouvrir Lancinet — message non lu") : "Lancinet");
    });
    try { sessionStorage.setItem(unreadKey, active ? "1" : "0"); } catch (_) {}
  }
  function isConversationOpen() { return widgets.some(function (w) { return w.classList.contains("open"); }); }

  function shell(widget) {
    var panel = widget.querySelector(".ime-ai-panel");
    panel.innerHTML = '<header class="lancinet-header"><div class="lancinet-identity"><span class="lancinet-avatar"><img alt="" src="' + imagePath(widget) + '"></span><span><strong>Lancinet</strong><small>Conseiller technico-commercial IM Énergie</small></span></div><div class="lancinet-actions"><button type="button" data-lancinet-reset aria-label="Recommencer">↻</button><button type="button" data-lancinet-close aria-label="Fermer">×</button></div></header><main class="ime-ai-body" aria-live="polite"></main><div class="ime-ai-quick"></div><form class="lancinet-compose"><label class="sr-only" for="lancinet-input">Message</label><textarea id="lancinet-input" class="ime-ai-input" rows="1" maxlength="' + CONFIG.maxMessageLength + '" placeholder="Écrivez votre message…"></textarea><button class="ime-ai-send" type="submit" aria-label="Envoyer">→</button></form><footer class="lancinet-footer">IM Énergie · Conversation confidentielle</footer>';
  }
  function row(value, user, system) {
    var el = document.createElement("div"); el.className = "lancinet-row " + (user ? "is-user" : "is-advisor") + (system ? " is-system" : "");
    el.innerHTML = '<div class="ime-ai-msg">' + text(value).replace(/\n/g, "<br>") + "</div>"; return el;
  }
  function renderMessages(widget) {
    var body = widget.querySelector(".ime-ai-body"); body.innerHTML = "";
    if (!engine.state.messages.length) body.appendChild(row(copy().welcome + " " + copy().choose, false));
    engine.state.messages.forEach(function (m) { body.appendChild(row(m.text, m.role === "user", m.role === "system")); });
    body.scrollTop = body.scrollHeight;
  }
  function renderOptions(widget, options) {
    var bar = widget.querySelector(".ime-ai-quick"); bar.innerHTML = "";
    (options || engine.options()).forEach(function (option) {
      if (option.action === "attachment") {
        var picker = document.createElement("button");
        picker.type = "button"; picker.dataset.action = "attachment"; picker.textContent = option.label; bar.appendChild(picker);
        return;
      }
      if (option.href) {
        var link = document.createElement("a");
        link.className = "lancinet-option-link";
        link.textContent = option.label;
        link.href = /^(?:[a-z]+:|\/\/)/i.test(option.href) ? option.href : (location.pathname.indexOf("/datasheets/") >= 0 ? "../" + option.href : option.href);
        if (/\.pdf(?:$|[?#])/i.test(link.href)) link.setAttribute("download", "");
        else { link.target = "_blank"; link.rel = "noopener"; }
        bar.appendChild(link);
        return;
      }
      var button = document.createElement("button"); button.type = "button"; button.dataset.value = option.id; button.textContent = option.label; bar.appendChild(button);
    });
    if (["specification", "addition", "review"].indexOf(engine.state.step) >= 0 && pendingAttachments.length) {
      var files = document.createElement("div"); files.className = "lancinet-files";
      files.textContent = pendingAttachments.map(function (file) { return file.name; }).join(" · "); bar.appendChild(files);
    }
    bar.hidden = !bar.children.length;
  }
  function sync(options) { widgets.forEach(function (w) { renderMessages(w); renderOptions(w, options); }); save(); }
  function push(role, value) { engine.state.messages.push({ role: role, text: String(value), at: Date.now() }); engine.state.messages = engine.state.messages.slice(-40); if ((role === "assistant" || role === "system") && !isConversationOpen()) setUnread(true); }
  function busy(widget, active) { widget.classList.toggle("is-busy", active); var input = widget.querySelector(".ime-ai-input"); var button = widget.querySelector(".ime-ai-send"); input.disabled = active; button.disabled = active; }
  function wait(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }
  function needsResearch(value, step) { return ["need", "application", "specification", "scope", "productFamily"].indexOf(step) >= 0 || /\b(ups|onduleur|redresseur|batterie|solaire|stockage|livraison|catalogue|solution|produit|inverter|rectifier|battery|solar|delivery|product)\b/i.test(value); }
  function showTyping(research) {
    widgets.forEach(function (w) {
      var body = w.querySelector(".ime-ai-body");
      var typing = document.createElement("div");
      typing.className = "lancinet-row is-advisor is-typing";
      typing.innerHTML = '<div class="ime-ai-msg"><span class="lancinet-typing-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>' + text(research ? copy().researching : copy().typing) + "</span></div>";
      body.appendChild(typing); body.scrollTop = body.scrollHeight;
    });
  }
  function chooseAttachments(widget) {
    var input = document.createElement("input"); input.type = "file"; input.multiple = true;
    input.accept = ".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.png,.jpg,.jpeg,.webp";
    input.addEventListener("change", function () {
      var incoming = Array.prototype.slice.call(input.files || []);
      if (incoming.length > 3) { push("system", engine.state.locale === "en" ? "You may attach up to 3 documents." : "Vous pouvez joindre au maximum 3 documents."); sync(engine.options()); return; }
      var invalid = incoming.find(function (file) { return file.size > 10 * 1024 * 1024; });
      if (invalid) { push("system", "Le document « " + invalid.name + " » dépasse la limite autorisée de 10 Mo."); sync(engine.options()); return; }
      var total = incoming.reduce(function (sum, file) { return sum + file.size; }, 0);
      if (total > 30 * 1024 * 1024) { push("system", engine.state.locale === "en" ? "The total size of the documents may not exceed 30 MB." : "La taille totale des documents ne peut pas dépasser 30 Mo."); sync(engine.options()); return; }
      pendingAttachments = incoming;
      if (incoming.length) submit(widget, "attachment_added", engine.state.locale === "en" ? "Technical document attached" : "Document technique joint");
    });
    input.click();
  }

  async function serverReply(message, completedStep, result) {
    var fallback = result.text;
    var official = Boolean(result.knowledgeKey);
    if (!official && ["need", "application", "specification", "scope", "productFamily"].indexOf(completedStep) < 0) return fallback;
    var supabase = root.IME_SUPABASE || {};
    if (!supabase.url || !supabase.anonKey) return fallback;
    try {
      if (!official && engine.state.step === "complete") return fallback;
      var response = await fetch(supabase.url.replace(/\/$/, "") + CONFIG.apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": supabase.anonKey, "Authorization": "Bearer " + supabase.anonKey },
        body: JSON.stringify({
          mode: official ? "official" : "acknowledgement",
          knowledgeKey: result.knowledgeKey || null,
          message: message,
          scenario: engine.state.scenario,
          completedStep: completedStep,
          nextStep: engine.state.step,
          locale: engine.state.locale === "en" ? "en" : "fr"
        })
      });
      if (!response.ok) return fallback;
      var payload = await response.json();
      if (!payload || typeof payload.reply !== "string" || !payload.reply.trim()) return fallback;
      var controlledReply = payload.reply.replace(/[*_`#>]/g, "").replace(/\s+/g, " ").trim();
      if (!controlledReply) return fallback;
      if (official) return (result.officialPrefix ? result.officialPrefix + " " : "") + controlledReply + (engine.state.scenario ? " " + engine.prompt() : "");
      return controlledReply + " " + engine.prompt();
    } catch (_) {
      return fallback;
    }
  }

  async function submit(widget, value, label) {
    value = String(value || "").trim(); if (!value || widget.classList.contains("is-busy")) return;
    if (value === "skip_attachment") pendingAttachments = [];
    var completedStep = engine.state.step;
    var research = needsResearch(value, completedStep);
    var startedAt = Date.now();
    var minimumDelay = research ? CONFIG.researchDelayMs : CONFIG.typingDelayMs;
    push("user", label || value); busy(widget, true); sync([]); showTyping(research);
    var result;
    try {
      result = engine.accept(value);
      result.text = await serverReply(value, completedStep, result);
      await wait(Math.max(0, minimumDelay - (Date.now() - startedAt)));
      if (!result.complete) push("assistant", result.text);
    }
    catch (_) { await wait(Math.max(0, minimumDelay - (Date.now() - startedAt))); result = { text: copy().error, options: [] }; push("system", result.text); }
    if (!result.complete) save();
    if (result.complete && root.IMELeadCapture && typeof root.IMELeadCapture.captureLancinetMessage === "function") {
      try {
        var delivery = await root.IMELeadCapture.captureLancinetMessage(value, result.text, pendingAttachments);
        if (!delivery || !delivery.ok) throw new Error("lead_not_sent");
        engine.state.sent = true; pendingAttachments = [];
        push("assistant", copy().transmitted + (delivery.reference ? " " + (engine.state.locale === "en" ? "Reference: " : "Référence : ") + delivery.reference : ""));
      }
      catch (_) {
        engine.state.step = "review";
        engine.touch();
        result.options = engine.retryOptions();
        push("system", copy().transmissionError);
      }
    }
    else if (result.complete) { engine.state.step = "review"; result.options = engine.retryOptions(); push("system", copy().transmissionError); }
    busy(widget, false); sync(result.options);
    var input = widget.querySelector(".ime-ai-input"); input.value = ""; input.focus();
  }
  function open(widget) { setUnread(false); widgets.forEach(function (w) { w.classList.toggle("open", w === widget); w.querySelector(".ime-ai-panel").setAttribute("aria-hidden", w === widget ? "false" : "true"); w.querySelector(".ime-ai-toggle").setAttribute("aria-expanded", w === widget ? "true" : "false"); }); renderMessages(widget); renderOptions(widget); setTimeout(function () { widget.querySelector(".ime-ai-input").focus(); }, 50); }
  function close(widget) { widget.classList.remove("open"); widget.querySelector(".ime-ai-panel").setAttribute("aria-hidden", "true"); widget.querySelector(".ime-ai-toggle").setAttribute("aria-expanded", "false"); }
  function reset() { pendingAttachments = []; var result = engine.reset(); engine.state.messages = [{ role: "assistant", text: result.text, at: Date.now() }]; sync(result.options); }
  function bind(widget) {
    shell(widget); close(widget); renderMessages(widget); renderOptions(widget);
    widget.querySelector(".ime-ai-toggle").addEventListener("click", function () { widget.classList.contains("open") ? close(widget) : open(widget); });
    widget.querySelector("[data-lancinet-close]").addEventListener("click", function () { close(widget); });
    widget.querySelector("[data-lancinet-reset]").addEventListener("click", reset);
    widget.querySelector(".ime-ai-quick").addEventListener("click", function (event) {
      var attachment = event.target.closest("button[data-action='attachment']"); if (attachment) { chooseAttachments(widget); return; }
      var button = event.target.closest("button[data-value]"); if (button) submit(widget, button.dataset.value, button.textContent);
    });
    widget.querySelector(".lancinet-compose").addEventListener("submit", function (event) { event.preventDefault(); submit(widget, widget.querySelector(".ime-ai-input").value); });
    widget.querySelector(".ime-ai-input").addEventListener("keydown", function (event) { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); widget.querySelector(".lancinet-compose").requestSubmit(); } });
  }
  widgets.forEach(bind);
  try { if (sessionStorage.getItem(unreadKey) === "1") setUnread(true); else if (sessionStorage.getItem(unreadKey) === null) setTimeout(function () { if (!isConversationOpen()) setUnread(true); }, 2600); } catch (_) {}
  setInterval(function () { if (engine.pauseIfNeeded()) { save(); widgets.forEach(function (w) { w.classList.add("is-paused"); }); } }, 30000);
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") widgets.forEach(close); });

  root.LancinetIA = { version: CONFIG.version, reset: reset, state: function () { return engine.state; }, messages: function () { return engine.state.messages; }, getLeadSnapshot: function () { return engine.snapshot(); } };
})(window);
