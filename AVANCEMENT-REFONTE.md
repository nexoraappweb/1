# Refonte de l’application, v5 (28/12/2026)
Modifiés depuis la v3 : app.js, app.css. sw.js est de nouveau identique à l’original. Vitrine inchangée.

## Terminé (interface, mode démo)
- Recherche : suggestions, historique, filtres par type et genre, meilleur résultat, état vide.
- Bibliothèque : favoris, albums, artistes, playlists, historique par jour, récents.
- Playlists : pages, mosaïque ou couleur au choix, création, modification, ajout de titres, recommandations.
- Artistes et albums : bannières, titres, présentation, albums, singles, collaborations, similaires.
- Profil : prénom, photo, genres préférés, réduction des animations, bibliothèque, abonnement.
- Abonnements : Découverte, Solo, Tribu (prix de la vitrine), détail et comparaison, sans paiement.

## Reste à faire
- Administration : les 11 écrans demandés (admin.html n’a pas été touché).
- Finitions des animations, essais Safari et appareils réels.

## Non connecté (phase 2)
Comptes, catalogue réel, synchronisation, souscription et paiement. Les collaborations et dates de sortie demanderont des champs dans le catalogue.

## Note sur sw.js
Déjà dans l’original, il est à la racine : après ouverture de l’application, il prend aussi en charge les requêtes de la vitrine (réseau d’abord, copie en cache hors ligne). À restreindre si vous le souhaitez.

## Tests (Chromium)
390, 820 et 1440 px sur les pages principales : aucune erreur JavaScript ni débordement horizontal. Recherche et création de playlist vérifiées.

# v6 : administration (28/12/2026)
Nouveaux fichiers : studio.html, studio.js, studio.css. Ouvrir `studio.html`.
admin.html (contenu de la vitrine), sw.js et les fichiers de la vitrine ne sont pas modifiés.

## Pages
Tableau de bord, catalogue, titres, artistes, albums, playlists, médiathèque, importation, utilisateurs, statistiques, paramètres.

## Fonctions de démonstration
Création, modification, suppression, publication ; recherche, filtres, tri ; ordre des pistes ; écoute ; import d’images et de sons ; comptes fictifs ; statistiques fictives ; réinitialisation. Données gardées dans le navigateur.

## À connecter
Authentification et rôles, base de données, stockage des fichiers, statistiques réelles, abonnements et paiement.

## Limites connues
- Le studio n’a aucune protection d’accès (données fictives uniquement).
- Ses changements n’apparaissent pas dans l’application d’écoute.
- Les sons importés disparaissent au rechargement ; les images sont recadrées en carré de 240 px.
- Retirer un fichier de la médiathèque ne le retire pas des titres.
- Les titres de démonstration n’ont pas de durée renseignée.
- admin.html garde son ancien design.

## Tests réellement faits (Chromium)
11 pages à 390, 820 et 1440 px sans débordement ni erreur JavaScript. Titres, artistes, albums, playlists : création, publication, suppression. Filtre par genre, réordonnancement (clic puis enregistrement), import audio, formule d’un compte, fenêtre média, densité. index.html et app.html chargés sans erreur JavaScript (polices web bloquées).
Non testés : import d’images, glisser-déposer, Safari, appareils réels, animations de la vitrine.

# v7 : interface d’écoute d’après les captures (28/12/2026)
Modifiés : app.js, app.css, app.html. Vitrine, sw.js et studio inchangés.
Nouveau : palette charbon et lilas, navigation flottante, mini-lecteur teinté, accueil, dossiers, pages playlist, Bilan, téléchargement hors ligne (stocké dans le navigateur).
Correction : les pages des sélections affichaient encore l’ancienne mise en page en v5 et v6.
Non repris : Jam, Podcasts, import par l’utilisateur, AirPlay.
Limites : pochettes temporaires ; hors ligne non essayé sans réseau ni sur iPhone ; Bilan compte les écoutes, pas les minutes.
