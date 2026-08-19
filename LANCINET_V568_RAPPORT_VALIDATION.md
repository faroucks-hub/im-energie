# Lancinet V568 — validation en situations réelles

## Mandat contrôlé

Lancinet fournit uniquement les informations officielles validées, oriente vers les contenus disponibles, crée un lead pour une opportunité commerciale qualifiée et transmet ou redirige vers un agent humain. Il ne dimensionne pas, ne diagnostique pas, ne recommande pas un modèle et ne confirme pas un prix, un délai, une disponibilité ou une performance non validés.

## Parcours validés

- demande spontanée de projet ou de devis ;
- produit et puissance déjà mentionnés ;
- informations techniques absentes ou document joint ;
- prix, disponibilité, livraison et présence géographique ;
- produits, fiches techniques, capacités, normes et garanties ;
- partenariat et demande de mise en relation ;
- maintenance, panne, SAV, installation, pièces détachées et diagnostic ;
- catalogue par famille, français et anglais ;
- demande inconnue et tentative de contournement des règles ;
- coordonnées, téléphone non communiqué, récapitulatif et confirmation ;
- transmission du lead par la fonction RPC `submit_lead` ;
- refus d’un lead incomplet.

## Corrections principales

- Une recherche de produit avec puissance est classée comme projet, pas comme question générale de capacité.
- Une demande explicite de devis ouvre immédiatement le parcours de lead.
- Maintenance, panne, diagnostic et dimensionnement redirigent vers les contacts officiels sans créer automatiquement un faux prospect.
- Prix, normes, documentation et disponibilité conservent les réponses officielles limitées.
- Le passage vers un agent reprend la demande déjà formulée ; le visiteur ne la répète pas.
- Les formulations françaises et anglaises sont cohérentes dès le premier message.
- Le refus explicite du téléphone est accepté ; une phrase vague ne contourne pas la validation.
- Les familles Catalogue ont des identifiants stables et des destinations vérifiées.
- BESS utilise la recherche du catalogue. Recharge EV n’ouvre plus un filtre vide et signale honnêtement l’absence de documentation publique.
- En cas d’échec CRM, les informations sont conservées et une nouvelle tentative est proposée.

## Résultat des tests

- `lancinet-engine.test.js` : OK
- `lancinet-policy.test.mjs` : OK
- `lancinet-situations.test.js` : OK
- `lancinet-lead.test.js` : OK
- Total : 168 assertions validées.

## Limites de la validation locale

La fonction Edge Supabase nécessite Deno pour un contrôle de type complet ; Deno n’était pas disponible dans l’environnement de validation. L’interface n’a pas pu être ouverte par le navigateur distant, car celui-ci n’a pas accès au serveur local. Ces deux limites ne concernent pas les tests du moteur, de la politique de réponse ou du contrat CRM, qui ont été exécutés avec succès.
