# V528 — Modal technique et bibliothèque SLD

## Modifications
- Partie image à gauche fixe.
- Seule la partie texte à droite est scrollable.
- Informations générales compactes : famille, phase, série, capacité et batterie.
- Présentation, applications, fonctions standard, options, résumé technique et SLD en fin de lecture.
- Deux actions conservées : téléchargement de la fiche technique et demande de devis.

## Bibliothèque SLD
Les schémas standards sont stockés dans :
`content/catalogue/images/sld/`

Chaque schéma existe en deux formats :
- `.svg` : source vectorielle modifiable ;
- `.png` : image transparente utilisée par le site.

Pour remplacer un SLD sans modifier le code, conserver exactement le même nom de fichier PNG.

## Cohérence technique
Les informations affichées sont regroupées par famille dans `IME_TECHNICAL_PROFILES` dans `catalogue.js`. Les fonctions standard, options et résumés techniques sont alignés sur le SLD de référence de chaque famille.
