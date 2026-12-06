# Liseuse

Lecteur de livres PDF et EPUB (sans DRM) pour lire en anglais, servi par GitHub Pages :
<https://connorssandja-byte.github.io/aprende/liseuse/>

## Ce qu'elle fait

- **Bibliothèque synchronisée** : chaque livre est converti en texte dans le navigateur, puis rangé dans le
  dossier d'application caché de Google Drive (`appDataFolder`, droit `drive.appdata` seulement : la liseuse ne voit
  aucun autre fichier du Drive). Un fichier `state.json` y garde la liste des livres, la progression et le carnet ;
  chaque appareil le fusionne élément par élément (le plus récent gagne).
- **Lecture** : texte remis en forme, taille réglable ; pour un PDF, l'icône page affiche aussi les pages originales.
  Les livres ouverts restent sur l'appareil (IndexedDB) et se relisent hors connexion.
- **Toucher un mot** : définition anglaise et phonétique ([dictionaryapi.dev](https://dictionaryapi.dev)),
  prononciation (voix du navigateur), « Traduire » (Google Traduction) et « Demander à Claude » (ouvre claude.ai
  avec la question et le passage ; la question est aussi copiée).
- **Carnet → génère** : les mots ajoutés partent vers le génère d'¡Aprende! en un copier-coller, au format des listes
  de `tools/genere/` (`en: mot   # traduction · Livre : « contexte »`). Un mot copié est marqué envoyé.

## Mise en place (une fois)

Il faut un ID client OAuth Google ; la page explique les étapes au premier lancement. L'origine autorisée est
`https://connorssandja-byte.github.io`. L'ID n'est pas un secret : on peut l'écrire dans `liseuse/config.js`
(`LISEUSE_CLIENT_ID`) pour ne plus le saisir sur chaque appareil. L'appli reste en mode test dans Google Cloud,
avec son adresse en utilisateur test.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | toute l'appli (HTML, CSS, JS) ; JSZip et pdf.js sont chargés depuis cdnjs à la première utilisation |
| `config.js` | `LISEUSE_CLIENT_ID` |

Elle ne touche à aucun fichier ni à aucune donnée d'¡Aprende!.
