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
- `tests/run.js` : les écrans ne sont testés que pour les langues actives ; les tests de fonctions lancent l'appli avec les trois langues (config servie sans `langs`), car beaucoup s'appuient sur les cartes espagnoles. Les tests du programme C1 sont sautés quand `courses/plan_c1.js` n'est pas chargé.
- `js/pending.js` (« + mot ») : seules les langues actives, et « Français → anglais ».
- `js/features.js` : succès de l'espagnol masqués.
- `js/stories.js` : histoire « Undercover Night » de l'auteur retirée (liée à ses rapports).
- `js/mix-session.js`, `js/review-reminder.js` : langues actives seulement ; avec une seule langue, la carte d'accueil devient « Séance · 15 min ».
- `js/level-test.js` : test de niveau B1 → C2 ouvert depuis la section Grammaire du parcours (`js/course.js`) ; la partie orale est masquée sans programme C1.
- `tools/genere/nathan/` : listes de génère de l'auteur, rangées à part.

## Récupérer les mises à jour de l'auteur

`git fetch` du dépôt d'origine, fusion, puis rejouer les réglages ci-dessus sur les fichiers qu'il a modifiés
et lancer `node tests/run.js` avant de pousser. Récupérations : 15/11/2026 (design pop, mode sombre, statistiques, `app.js` découpé en `js/`, tests) ;
21/11/2026 (« + mot », cartes de production et d'écoute, atelier des cartes difficiles, import des rapports d'oral,
mes textes oraux, succès par langue, QCM sans faux pièges, outil `tools/genere.js`) ;
02/12/2026 (séance chronométrée, rappel des révisions à l'ouverture, mode rattrapage, onglet « Acquis »,
atelier « mots confondus », cartes en plus niveau 2, lissage de la charge, histoire « Boss Rush Night ») ;
20/12/2026 (test de niveau B1 → C2, voix ElevenLabs des histoires, lecteur des textes oraux, histoires
« Heatwave Getaway », « Clogged Sink », « Podcast Night », « Campfire Talk »).
