# Rapport, étape 1 (28/12/2026)
## Modifié
app.css, app.js, app.html (polices), sw.js (cache ts3). Les autres fichiers sont inchangés.
## Testé et réussi (Chromium, sans Supabase ; 375, 390, 430, 768, 1366, 1440, 1920 px)
Lancement de la lecture, ouverture du lecteur complet, retrait d'un titre de la file, recherche sans accents, aucune erreur JavaScript, pas de débordement horizontal sur la recherche.
## Codé mais non testé
Précédent/suivant, aléatoire, répétition, progression, volume, lire ensuite, réorganisation de la file et des playlists, message d'erreur audio.
## Non testé (configuration ou appareil requis)
Comptes, synchronisation, SQL, RLS, admin, PWA, iPhone, Android. Le rendu visuel n'a pas été relu à l'œil.
## Constat d'audit
L'administration importe la musique dans le brouillon du site, pas dans la table `tracks` lue par l'application.
## Configuration
Voir LIVRAISON.md (Supabase, config.js, GitHub Pages).
## Reste à faire
Admin du catalogue, site commercial, pages artistes et albums enrichies (photo, année, durée, similaires), paroles synchronisées, visualiseur, glisser-déposer, image et partage des playlists, historique de recherche, photo de profil, mot de passe oublié, abonnements et paiement, nouvelles migrations SQL.
