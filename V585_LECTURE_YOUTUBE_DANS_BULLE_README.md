# V585 — Lecture YouTube dans la bulle

- Suppression de la redirection vers une page YouTube lors du clic.
- Les vidéos sont toujours ouvertes dans le lecteur modal de la page Expertise.
- Le lecteur intégré requiert que le site soit servi en HTTP/HTTPS ; une ouverture directe du fichier HTML local ne fournit pas l’origine exigée par YouTube.
- La politique de référent et le paramètre d’origine restent configurés pour le déploiement web.
- Sous Windows, `TESTER_LE_SITE_WINDOWS.bat` lance un serveur HTTP local et ouvre directement la page Expertise pour tester la lecture dans la bulle.
