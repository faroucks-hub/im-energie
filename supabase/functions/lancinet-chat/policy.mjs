const ids = new Set(["noted", "detail", "technical", "proposal"]);

const replies = Object.freeze({
  fr: Object.freeze({
    noted: "J’ai bien pris note de votre demande.",
    detail: "Merci pour cette précision.",
    technical: "Merci, les informations communiquées sont bien prises en compte.",
    proposal: "Merci, votre proposition est bien prise en compte."
  }),
  en: Object.freeze({
    noted: "I have recorded your request.",
    detail: "Thank you for that detail.",
    technical: "Thank you, the information provided has been taken into account.",
    proposal: "Thank you, your proposal has been taken into account."
  })
});

const defaults = Object.freeze({
  need: "noted",
  application: "detail",
  specification: "technical",
  scope: "proposal",
  productFamily: "noted"
});

export function selectApprovedReply(candidate, locale, completedStep) {
  const raw = String(candidate || "").trim();
  const fallbackId = defaults[completedStep] || "noted";
  const selectedId = ids.has(raw) ? raw : fallbackId;
  const language = locale === "en" ? "en" : "fr";
  return {
    reply: replies[language][selectedId],
    selectedId,
    blocked: raw && !ids.has(raw) ? "unapproved_model_output" : null
  };
}

export function validateReply(value) {
  const reply = String(value || "").replace(/\s+/g, " ").trim();
  const approved = Object.values(replies.fr).concat(Object.values(replies.en));
  return approved.includes(reply) ? { reply, reason: null } : { reply: null, reason: "unapproved_reply" };
}
