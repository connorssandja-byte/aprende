# Mon profil (copie de Connors)

| | |
|---|---|
| Prénom | Connors |
| Langue maternelle | français |
| Langue apprise | anglais seul (`config.js` : `langs: ['en']`) ; l'espagnol et le lingala restent dans le code, masqués |
| Niveau | B1+ → objectif B2 professionnel |
| Variante | anglais américain, oral en priorité |
| Thèmes | affacturage, démarrage de clients (onboarding), appels, e-mails, chiffres ; football, e-sport, séries |
| Erreurs à traiter | -s de la 3e personne · préposition + -ing · make / do · go to · who / which · pluriel après « one of the » · discours rapporté |
| Prononciation | th, voyelles longues / courtes, R final, lettres muettes |
| Ton | direct et concis |
| Jour du « génère » | vendredi |
| Dépôt | `connorssandja-byte/aprende` |

## Ce qui a changé par rapport à l'appli d'origine

- `config.js` : mode local, pas de progression embarquée, `langs: ['en']`.
- `js/lang.js` : `APP_LANGS` (langues actives), utilisé dans `js/` pour filtrer l'accueil, les quotidiennes, les objectifs, les badges et la révision.
- `courses/en.js` : sections « Tes erreurs fossiles » (5 unités) et « Factoring et onboarding » (6 unités, accès libre) en tête ; les unités C1+ / C2 et « Perso » de l'auteur sont retirées.
- `courses/en.js` : section « Grammaire » (10 unités en accès libre, 10 questions chacune : 2 consolidations B1, 8 points B2) et `placement` (n° de section du test de positionnement).
- `js/course.js` : test de positionnement (`crsAskPlacement`, mode `placement` : 2 questions par leçon, une leçon réussie à 2 sur 2 est validée) ; 3 questions de grammaire par leçon quand l'unité en a plus de 4.
- `courses/feedback_en_connors.js` : les fiches des nouvelles unités et des mots ajoutés.
- `js/data-en.js` (paquet `ENGLISH`) et `js/journal.js` (journal) : vidés, puis remplis par mes ajouts.
- `js/en-oral.js` : phrases de prononciation ciblées ; `js/stories.js` : histoire « The Kickoff Call ».
- `index.html` : `courses/plan_c1.js` (programme C1 de l'auteur) n'est pas chargé.
- `tests/run.js` : ne teste que les langues actives.

## Récupérer les mises à jour de l'auteur

`git fetch` du dépôt d'origine, fusion, puis rejouer les réglages ci-dessus sur les fichiers qu'il a modifiés
et lancer `node tests/run.js` avant de pousser. Dernière récupération : 15/11/2026 (design pop, mode sombre,
statistiques en tableau de bord, `app.js` découpé en `js/`, tests automatiques).
