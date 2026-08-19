# Site IM Énergie V518 — un fichier distinct par emplacement visuel

## Images remplaçables sans ambiguïté

Chaque article et chaque emplacement visuel possède maintenant un fichier
portant un nom métier explicite. Deux articles différents peuvent encore
afficher provisoirement la même photographie, mais ils ne partagent plus le
même fichier source. Le remplacement de l’un ne modifie donc plus l’autre.

La rubrique « Réseau & Partenaires » utilise six images indépendantes dans
`content/accueil/images/partenaires/`. Les six cartes répétées à la fin du
carrousel réutilisent volontairement ces mêmes fichiers pour assurer un
défilement continu.

## Nouvelle organisation des contenus

Les images, vidéos et documents publics sont regroupés dans `content/`.
Chaque page possède son dossier autonome avec un `manifest.json` :

- `content/accueil/`
- `content/a-propos/`
- `content/solutions/`
- `content/expertise/`
- `content/projets/`
- `content/contact/`
- `content/catalogue/`
- `content/commun/` pour le logo et Lancinet

Pour remplacer un contenu sans modifier le code, conservez son nom, son format
et son emplacement. L’inventaire détaillé se trouve dans `content/README.md`.

## Lancinet V516 — récapitulatif final et documents maîtrisés

Cette version consolide la fondation : moteur d’état déterministe, IA limitée à la classification des accusés de réception, réponses officielles lues dans la base privée validée, contrôle d’origine, limitation d’appels, CRM qualifié et interface compacte.

## Politique Claude fermée

Claude ne rédige plus aucun texte présenté au visiteur. Il sélectionne seulement un identifiant parmi quatre valeurs autorisées. Le serveur transforme cet identifiant en formulation IM Énergie prévalidée. Toute autre sortie, instruction injectée ou phrase improvisée est rejetée et remplacée par une formulation déterministe liée à l’étape du parcours.

Le parcours projet utilise une question technique groupée, accepte immédiatement une fiche technique ou un cahier des charges, conserve le document dans le lead et présente un récapitulatif avant toute transmission.

La demande de document n’est plus répétée en fin de parcours. Le récapitulatif propose seulement de valider ou d’ajouter une précision. Lancinet accepte jusqu’à trois fichiers de 10 Mo chacun, dans une limite totale de 30 Mo. Les fiches PDF du site utilisent désormais un téléchargement direct.

## Frontières retenues

- `js/lancinet.config.js` : configuration publique et durée de session.
- `js/lancinet.engine.js` : scénarios et collecte structurée, sans accès au DOM ni au CRM.
- `js/lancinet.js` : interface, accessibilité, persistance de session et appel du contrat CRM.
- `css/components/lancinet.css` : design unique, responsive, sans couches correctives historiques.
- `js/ime-leads.js` : contrat existant conservé pour appeler `submit_lead()` côté Supabase.

## Règles actives

- Scénarios : Projet, Partenariat, Expert, Catalogue.
- Une seule étape active à la fois.
- Aucune création CRM avant la fin d’un scénario qualifiant.
- Les demandes commerciales et les demandes explicites de mise en relation peuvent ouvrir un parcours de lead.
- Les pannes, maintenances, diagnostics, calculs et demandes hors référentiel sont redirigés vers les coordonnées officielles sans création automatique de lead.
- Société, nom et e-mail valides obligatoires avant transmission.
- Le score et la déduplication restent sous l’autorité de `submit_lead()`.
- Session locale limitée à 60 minutes et pause après 6 minutes d’inactivité.
- Français et anglais couverts par la même logique.
- Deux incompréhensions successives déclenchent une orientation vers un responsable.
- Les pays sont normalisés avec gestion des variantes, villes et fautes courantes.
- Les pièces jointes Lancinet sont limitées à trois fichiers de 10 Mo et stockées dans un bucket privé.
- Le refus explicite de communiquer un téléphone est accepté sans assouplir la validation d’un numéro effectivement saisi.
- Les familles Catalogue utilisent des identifiants bilingues stables et ouvrent directement la catégorie correspondante.

## Validation conversationnelle V568

Les tests automatisés couvrent le moteur, la politique fermée et des situations réelles en français et en anglais : devis, projet, prix, livraison, disponibilité produit, documents, normes, partenariat, maintenance, panne, dimensionnement refusé, demande inconnue, changement de sujet, téléphone non communiqué, catalogue et tentative d’injection. Exécution :

```bash
node tests/lancinet-engine.test.js
node tests/lancinet-policy.test.mjs
node tests/lancinet-situations.test.js
node tests/lancinet-lead.test.js
```

## Déploiement Supabase

1. Exécuter les migrations dans l’ordre, y compris celles du bucket privé et de la base officielle.
2. Déployer `lancinet-chat` et `lancinet-attachment`.
3. Configurer `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` et `LANCINET_ALLOWED_ORIGINS` côté serveur.
4. Ne jamais exposer la clé Anthropic ou la clé `service_role` dans le navigateur.

Claude ne remplace pas le moteur et ne rédige aucune réponse officielle. Pour les étapes de collecte, il peut uniquement sélectionner un accusé de réception parmi quatre formulations autorisées. Les réponses aux questions reconnues sont lues telles quelles dans `lancinet_knowledge`; en cas d’indisponibilité du serveur, le moteur affiche la formulation locale prévalidée correspondante. Toute question non couverte est redirigée vers un responsable IM Énergie.
