# THE STREAM, phase 2
## Audit
L’onglet « Musique » (renommé « Vitrine ») écrit dans `site_draft.data.tracks`, puis `site_versions` : il n’alimente que le site. L’application lit la table `tracks`. De plus `config.js` est vide : rien ne passe par Supabase.

## Mise en service
1. Utiliser un projet Supabase dédié (pas « Console depot », qui a déjà sa table `admins`). Sauvegarder s’il contient des données.
2. Exécuter `schema.sql`, `streaming.sql`, puis `migrations/003_catalogue.sql`. Ne pas rejouer `streaming.sql` ensuite (il rouvrirait la lecture de tous les titres).
3. Créer votre utilisateur dans Authentication, puis : `insert into public.admins values ('<id utilisateur>');`
4. Renseigner `config.js` (URL et clé publique uniquement).
5. Admin, onglet Catalogue : artiste, album (cocher Publié), titre (statut Publié).

## Tests
| Test | Résultat |
|---|---|
| Syntaxe JavaScript | Réussi |
| Application : affichage, recherche, disparition d’un titre retiré (Supabase simulé, 390 px) | Réussi |
| Ouverture du formulaire titre (simulé) | Réussi |
| SQL, RLS, droits, Storage | Non exécutés |
| Parcours réel en 11 étapes, lecture audio, erreurs d’import | Non exécutés |

## Sécurité et limites
- Audio dans un bucket privé, lu par URL signée de 6 h : après dépublication, une URL déjà émise reste valable jusqu’à expiration.
- Les pochettes et les anciens titres avec `url` publique restent accessibles par leur adresse.
- Les titres existants restent publiés. Les morceaux de l’onglet Vitrine ne sont pas importés.
- La session admin expire après environ 1 h : se reconnecter.
- Non réalisés : import groupé, glisser-déposer des pistes (utiliser le numéro de piste), affichage des artistes associés, nouvel algorithme de recommandation, aperçu d’un album complet.
