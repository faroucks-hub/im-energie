# V584 — Correction YouTube erreur 153

- Politique `strict-origin-when-cross-origin` appliquée explicitement à la page et aux lecteurs YouTube.
- Origine du site transmise au lecteur lorsque la page est publiée en HTTP/HTTPS.
- En ouverture locale depuis le ZIP (`file://`), la vidéo s’ouvre directement sur YouTube : un fichier local ne peut pas fournir le `HTTP Referer` exigé par YouTube.
- Le fonctionnement intégré reste inchangé une fois le site publié sur un domaine HTTPS.
