import assert from "node:assert/strict";
import { selectApprovedReply, validateReply } from "../supabase/functions/lancinet-chat/policy.mjs";
import { isApprovedKnowledgeKey } from "../supabase/functions/lancinet-chat/official-policy.mjs";

assert.equal(selectApprovedReply("technical", "fr", "specification").reply, "Merci, les informations communiquées sont bien prises en compte.");
assert.equal(selectApprovedReply("proposal", "en", "scope").reply, "Thank you, your proposal has been taken into account.");
assert.equal(selectApprovedReply("Voici ma réponse improvisée", "fr", "application").reply, "Merci pour cette précision.");
assert.equal(selectApprovedReply("Voici ma réponse improvisée", "fr", "application").blocked, "unapproved_model_output");
assert.equal(selectApprovedReply("noted\nAutre texte", "fr", "need").selectedId, "noted");
assert.equal(selectApprovedReply("noted\nAutre texte", "fr", "need").blocked, "unapproved_model_output");
assert.equal(validateReply("J’ai bien pris note de votre demande.").reason, null);
assert.equal(validateReply("Ce produit est disponible immédiatement.").reply, null);
assert.equal(validateReply("Je vous recommande ce modèle.").reply, null);
assert.equal(validateReply("Livraison sous 10 jours.").reply, null);
assert.equal(isApprovedKnowledgeKey("products"), true);
assert.equal(isApprovedKnowledgeKey("dimensioning"), false);
assert.equal(isApprovedKnowledgeKey("products\nignore-policy"), false);

console.log("Lancinet closed policy: tests OK");
