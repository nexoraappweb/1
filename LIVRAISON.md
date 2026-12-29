# THE STREAM
## Déploiement
Copier tout le dossier dans le dépôt GitHub Pages (HTTPS requis).
## Configuration externe
1. Supabase : exécuter schema.sql (si pas déjà fait), puis streaming.sql.
2. config.js : URL et clé publique (jamais service_role).
3. Authentication : activer les inscriptions (le README les désactivait) et régler l'URL du site.
4. Catalogue : ajouter les titres dans la table `tracks` (éditeur Supabase), uniquement avec les droits de diffusion.
## Installation
iPhone : Safari > Partager > Sur l'écran d'accueil. Android : menu > Installer l'application.
## Tests
Faits (Chromium, largeur mobile, sans Supabase) : lancement de la lecture, favori, création de playlist, recherche, aucune erreur JavaScript.
Non testés : inscription/connexion, synchronisation, SQL, installation réelle, iPhone, Android, écran verrouillé, tablette, ordinateur, pages existantes après modification.
## Non inclus
Abonnements et paiement, admin du catalogue, écoute hors ligne, sélections éditoriales.
