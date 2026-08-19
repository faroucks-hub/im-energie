# V586 — Navigation persistante

- Barre supérieure et navigation maintenues visibles pendant le défilement sur toutes les pages principales.
- Conservation du comportement `position: sticky` existant.
- Correction du conflit `overflow-x:hidden` sur `html, body`, remplacé par `overflow-x:clip` afin de ne pas créer de conteneur de défilement qui neutralise le sticky.
- Aucun changement visuel du header.
- Aucun changement Supabase / Lancinet.
