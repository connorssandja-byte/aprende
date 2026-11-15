// ¡Aprende! — js/journal.js : Journal des mots (JOURNAL_SESSIONS), règles de grammaire et leur révision
// ═══════════════════════════════════════════════
// JOURNAL
// ═══════════════════════════════════════════════
// ═══════════════════════════════════════════════
// GRAMMAR RULES DATABASE — structured for SRS review
// Each rule: id, lang, theme, title, rule (recto), details (verso), examples, session
// ═══════════════════════════════════════════════
const GRAMMAR_RULES = [
  // ─── 🇨🇩 LINGALA ───
  {
    id: "ln-aka-habituel",
    lang: "ln",
    theme: "Suffixes",
    title: "Suffixe -aka = habituel/itératif",
    rule: "Que signifie le suffixe -aka ajouté à un verbe en lingala ?",
    details: "Le suffixe -aka transforme un verbe en action HABITUELLE ou RÉPÉTÉE dans le temps. Il indique un état permanent, pas un moment précis.",
    examples: [
      "nalingi = j'aime (maintenant) → nalingaka = j'aime (toujours, habituellement)",
      "nasepeli = je me réjouis (maintenant) → nasepelaka = je me réjouis (habituellement)",
      "nalobi = je parle → nalobaka = je parle (habituellement)",
      "abini = il danse → abinaka = il danse (habituellement)",
    ],
    session: "4 octobre 2026"
  },
  {
    id: "ln-zo-present",
    lang: "ln",
    theme: "Temps verbaux",
    title: "Infixe -zo- = présent progressif",
    rule: "Comment former le présent progressif (être en train de) en lingala ?",
    details: "L'infixe -zo- s'ajoute entre le préfixe sujet et la racine du verbe pour indiquer une action EN COURS, en train de se faire maintenant.",
    examples: [
      "nalia = je mange → nazolia = je suis en train de manger",
      "akeyi = il va → azokeyi = il est en train d'aller",
      "tolobi = nous parlons → tozoloba = nous sommes en train de parler",
    ],
    session: "29 septembre 2026"
  },
  {
    id: "ln-nako-futur",
    lang: "ln",
    theme: "Temps verbaux",
    title: "Préfixe na-ko- = futur",
    rule: "Comment former le futur en lingala ?",
    details: "Le préfixe na-ko- (ou a-ko-, to-ko-, bo-ko-, ba-ko- selon le sujet) placé avant la racine indique une action future.",
    examples: [
      "nakosala = je ferai (na-ko-sala)",
      "akokende = il ira (a-ko-kende)",
      "tokolia = nous mangerons (to-ko-lia)",
      "bakoya = ils viendront (ba-ko-ya)",
    ],
    session: "5 juin 2026"
  },
  {
    id: "ln-trilogie-temps",
    lang: "ln",
    theme: "Temps verbaux",
    title: "Trilogie temporelle : passé / présent / futur",
    rule: "Comment construire les 3 temps principaux en lingala (passé, présent, futur) ?",
    details: "Le lingala utilise des infixes/suffixes différents pour chaque temps : -i/-aki pour le passé, -zo- pour le présent progressif, na-ko- pour le futur.",
    examples: [
      "Passé : naliaki (j'ai mangé) — infixe -aki",
      "Présent progressif : nazolia (je suis en train de manger) — infixe -zo-",
      "Habituel : nalia (je mange) ou nalingaka (j'aime toujours) — base ou -aka",
      "Futur : nakolia (je mangerai) — préfixe na-ko-",
    ],
    session: "5 juin 2026"
  },
  {
    id: "ln-kokoma-homophones",
    lang: "ln",
    theme: "Faux amis",
    title: "Kokoma — verbe homophone",
    rule: "Que signifie 'kokoma' en lingala ? (⚠️ 2 sens différents)",
    details: "Kokoma a DEUX sens complètement différents selon le contexte. Un faux ami interne — attention à la confusion.",
    examples: [
      "kokoma 1 = écrire (nakomi mokanda = j'ai écrit une lettre)",
      "kokoma 2 = devenir / arriver (akomi monene = il est devenu grand)",
      "Le contexte lève l'ambiguïté",
    ],
    session: "29 septembre 2026"
  },
  {
    id: "ln-kobaka",
    lang: "ln",
    theme: "Suffixes",
    title: "kobaka + racines (lingala urbain)",
    rule: "Comment former des expressions mixtes lingala-français à Kinshasa ?",
    details: "kobaka est un verbe utilisé à Kinshasa pour fusionner des mots français dans la grammaire lingala. Caractéristique du lingala urbain moderne.",
    examples: [
      "kobaka pardon = demander pardon (fr: pardon + grammaire ln)",
      "kobaka attention = faire attention",
      "Phénomène de code-switching institutionnalisé",
    ],
    session: "29 septembre 2026"
  },
  {
    id: "ln-ezape-contraction",
    lang: "ln",
    theme: "Prononciation",
    title: "Contractions orales de Kinshasa",
    rule: "Comment reconnaître les contractions du lingala parlé (vs standard) ?",
    details: "Le lingala de Kinshasa oral contracte systématiquement certaines formes. Essentiel à comprendre pour la musique, la radio, les films.",
    examples: [
      "ezali te → ezape / eza te (ce n'est pas)",
      "mpo → po (pour / parce que)",
      "nazali → naza (je suis)",
      "Très courant dans gospel et musique populaire",
    ],
    session: "4 octobre 2026"
  },
  {
    id: "ln-yomuta-emphase",
    lang: "ln",
    theme: "Structures",
    title: "Yo muta + verbe = C'est toi qui… (emphase)",
    rule: "Comment créer une structure emphatique en lingala (surtout religieuse) ?",
    details: "La particule 'muta' (ou 'nde') après un pronom crée une emphase forte, typique des textes religieux et des cantiques. Met en valeur le sujet.",
    examples: [
      "Yo muta kelela biso = C'est TOI qui nous a créés",
      "Ngai muta nalobi = C'est MOI qui parle",
      "Nzambe nde akeli = C'est Dieu qui a créé",
      "Registre : prières, cantiques, discours formels",
    ],
    session: "4 octobre 2026"
  },

  // ─── 🇪🇸 ESPAGNOL ───
  {
    id: "es-preterit-irreg",
    lang: "es",
    theme: "Temps verbaux",
    title: "Prétérit irrégulier (querer, predecir, etc.)",
    rule: "Comment se forment les prétérits irréguliers de querer, predecir, hacer, decir ?",
    details: "Certains verbes très fréquents ont un radical complètement différent au prétérit (passé simple). À apprendre par cœur — pas de règle logique.",
    examples: [
      "querer → quise, quisiste, quiso, quisimos, quisisteis, quisieron",
      "predecir → predije, predijiste, predijo, predijimos, predijisteis, predijeron",
      "hacer → hice, hiciste, hizo, hicimos, hicisteis, hicieron",
      "decir → dije, dijiste, dijo, dijimos, dijisteis, dijeron",
    ],
    session: "28 mai 2026"
  },
  {
    id: "es-laismo-leismo",
    lang: "es",
    theme: "Pronoms",
    title: "Laísmo vs Leísmo",
    rule: "Qu'est-ce que le laísmo et le leísmo en espagnol ?",
    details: "Erreurs/variantes régionales dans l'usage des pronoms COD/COI. Le laísmo (féminin) est stigmatisé, le leísmo (masculin humain) est accepté par la RAE à Madrid.",
    examples: [
      "Standard : La vi (COD féminin) / Le dije (COI)",
      "Laísmo (incorrect) : La dije (au lieu de Le dije)",
      "Leísmo (accepté) : Le vi (au lieu de Lo vi) pour personne masculine",
      "Castille et Madrid utilisent le leísmo couramment",
    ],
    session: "28 mai 2026"
  },
  {
    id: "es-sino-pero",
    lang: "es",
    theme: "Structures",
    title: "Sino vs Pero",
    rule: "Quand utiliser 'sino' plutôt que 'pero' en espagnol ?",
    details: "Les deux se traduisent par 'mais' en français, mais ont des usages précis. SINO = contradiction après une négation. PERO = restriction/opposition sans contradiction.",
    examples: [
      "No es rojo, SINO azul = Ce n'est pas rouge, mais bleu (contradiction)",
      "Es caro, PERO vale la pena = C'est cher, mais ça vaut le coup (opposition)",
      "No vino Juan sino Pedro = Pas Juan mais Pedro",
      "Es inteligente pero perezoso = Il est intelligent mais paresseux",
    ],
    session: "28 mai 2026"
  },
  {
    id: "es-superlatif-isimo",
    lang: "es",
    theme: "Structures",
    title: "Superlatif absolu -ísimo",
    rule: "Comment former le superlatif absolu en espagnol avec -ísimo ?",
    details: "On ajoute -ísimo/-ísima à l'adjectif (en retirant la voyelle finale) pour exprimer un degré très élevé. Équivaut à 'extrêmement + adjectif'.",
    examples: [
      "grande → grandísimo (extrêmement grand)",
      "fácil → facilísimo (ultra facile)",
      "rico → riquísimo (délicieux / très riche) ⚠️ c → qu",
      "largo → larguísimo (très long) ⚠️ g → gu",
      "feliz → felicísimo ⚠️ z → c",
    ],
    session: "30 mai 2026"
  },
  {
    id: "es-gerondif-pronom",
    lang: "es",
    theme: "Pronoms",
    title: "Gérondif + pronom collé",
    rule: "Comment attacher un pronom à un gérondif en espagnol ?",
    details: "Avec le gérondif (-ando/-iendo), les pronoms se collent EN FIN du verbe et nécessitent un accent écrit pour conserver l'accentuation originale.",
    examples: [
      "diciendo + me = diciéndome (en me disant)",
      "dando + nos + lo = dándonoslo (en nous le donnant)",
      "comprando + los = comprándolos (en les achetant)",
      "L'accent écrit est OBLIGATOIRE pour marquer la syllabe tonique",
    ],
    session: "5 juin 2026"
  },
  {
    id: "es-no-preterit",
    lang: "es",
    theme: "Structures",
    title: "No + prétérit = refus actif",
    rule: "Quelle nuance apporte 'no' + prétérit en espagnol ?",
    details: "Contrairement au français, 'no' + prétérit exprime un REFUS ACTIF ou une décision volontaire de ne pas faire, pas juste une absence d'action.",
    examples: [
      "No fui a la fiesta = J'ai refusé d'aller à la fête (décision)",
      "No comí = J'ai (volontairement) pas mangé",
      "No le respondí = Je n'ai pas voulu lui répondre",
      "Pour une simple absence : usage de l'imparfait ou autre tournure",
    ],
    session: "5 juin 2026"
  },
  {
    id: "es-fallar-fallecer",
    lang: "es",
    theme: "Faux amis",
    title: "fallar vs fallecer",
    rule: "Quelle est la différence entre 'fallar' et 'fallecer' en espagnol ?",
    details: "Deux verbes qui se ressemblent mais ont des sens complètement différents. Attention au piège : fallar = échouer, fallecer = mourir.",
    examples: [
      "fallar = échouer / rater / faire défaut (falló el examen)",
      "fallecer = décéder / mourir (soutenu) (ha fallecido su padre)",
      "⚠️ 'ha fallado' = il a échoué ≠ 'ha fallecido' = il est décédé",
      "Même racine latine (fallere = tromper) mais évolution sémantique divergente",
    ],
    session: "4 octobre 2026"
  },
  {
    id: "es-capaz-regional",
    lang: "es",
    theme: "Variantes régionales",
    title: "capaz = peut-être (Río de la Plata)",
    rule: "Que signifie 'capaz' en argot argentin/uruguayen ?",
    details: "En Argentine, Uruguay et Río de la Plata, 'capaz' est utilisé comme équivalent de 'peut-être' / 'probablement'. Synonyme oral de 'quizás' ou 'tal vez'.",
    examples: [
      "Capaz que viene = Peut-être qu'il vient",
      "Capaz llueve mañana = Il va peut-être pleuvoir demain",
      "Capaz que sí = Peut-être que oui",
      "⚠️ En Espagne, 'capaz' garde uniquement le sens de 'capable'",
    ],
    session: "4 octobre 2026"
  },
  {"id": "en-delatin", "lang": "en", "theme": "Registre", "title": "Délatiniser : phrasal verbs > mots latins", "rule": "Pourquoi un francophone sonne-t-il trop formel en anglais, et comment l'éviter ?", "details": "Le français pousse vers les mots d'origine latine (postpone, tolerate, investigate), corrects mais formels. À l'oral, les Américains préfèrent les phrasal verbs.", "examples": ["postpone → put off", "tolerate → put up with", "investigate → look into", "discover → find out", "refuse → turn down"], "session": "5 octobre 2026"},
  {"id": "en-flap-t", "lang": "en", "theme": "Prononciation", "title": "Flap T et réductions américaines", "rule": "Comment se prononce le T entre deux voyelles en anglais américain ?", "details": "Entre deux voyelles (ou après R), le T américain devient un D rapide, le « flap T ». Les mots grammaticaux se réduisent aussi à l'oral.", "examples": ["water → « wader » · better → « bedder »", "a lot of → « a lodda » · get it → « geddit »", "going to → gonna · want to → wanna", "what do you → « whaddaya »"], "session": "5 octobre 2026"},
  {"id": "es-article-possessif", "lang": "es", "theme": "Pronoms", "title": "Article au lieu du possessif (vêtements, corps)", "rule": "Comment dire « J'enlève mes chaussures » en espagnol ?", "details": "Avec les vêtements et les parties du corps, l'espagnol met l'ARTICLE, pas le possessif : le pronom réfléchi indique déjà à qui c'est. Le possessif est un calque du français.", "examples": ["✅ Me quito los zapatos · ❌ Me quito mis zapatos", "✅ Me duele la cabeza · ❌ Me duele mi cabeza", "✅ Se lavó las manos · ❌ Se lavó sus manos"], "session": "8 octobre 2026"},
  {"id": "es-quitar-quitter", "lang": "es", "theme": "Faux amis", "title": "quitar ≠ quitter", "rule": "Comment dire « quitter » un lieu ou une personne en espagnol ?", "details": "quitar = enlever, retirer. Pour quitter un lieu : salir de / irse de. Pour quitter quelqu'un : dejar.", "examples": ["Quita los platos = Enlève les assiettes", "Salí de casa = J'ai quitté la maison", "Me dejó = Il m'a quitté"], "session": "8 octobre 2026"},
  {"id": "es-llevar-gerundio", "lang": "es", "theme": "Temps verbaux", "title": "llevar + durée + gérondif", "rule": "Comment dire « Ça fait deux ans que j'étudie l'espagnol » de façon naturelle ?", "details": "llevar + durée + gérondif exprime une action commencée dans le passé qui continue encore. Plus naturel à l'oral que « desde hace ». Négatif : llevar + durée + sin + infinitif.", "examples": ["Llevo dos años estudiando español.", "¿Cuánto tiempo llevas esperando?", "Llevo tres días sin dormir bien.", "Se lleva diciendo años que… = On dit depuis des années que…"], "session": "8 octobre 2026"},
  {"id": "es-sino-si-no", "lang": "es", "theme": "Structures", "title": "sino (1 mot) ≠ si no (2 mots)", "rule": "Quelle différence entre « sino » et « si no » ?", "details": "Ils se prononcent pareil. si no = si + ne… pas (condition). sino = mais (correction après une négation). Test : si tu peux traduire « si… ne… pas », c'est deux mots.", "examples": ["Si no vienes, me voy. = Si tu ne viens pas, je pars.", "No viene él, sino ella. = Ce n'est pas lui qui vient, mais elle."], "session": "8 octobre 2026"},
  {"id": "es-devenir", "lang": "es", "theme": "Structures", "title": "Les 4 verbes de « devenir »", "rule": "Quel verbe utiliser pour « devenir » selon le type de changement ?", "details": "ponerse : changement passager (humeur, couleur). volverse : changement profond (caractère). hacerse : par effort ou choix (métier, religion). quedarse : résultat d'un événement.", "examples": ["Me pongo nervioso. (passager)", "Se volvió loco. (profond)", "Se hizo médico. (effort)", "Se quedó sorprendido / ciego. (résultat)"], "session": "8 octobre 2026"},
  {"id": "es-ito-pejoratif", "lang": "es", "theme": "Suffixes", "title": "Diminutif -ito : affectueux OU péjoratif", "rule": "Que peut exprimer le diminutif -ito en espagnol, à part « petit » ?", "details": "-ito peut être tendre (un cafecito, mi abuelita) ou ironique et méprisant (ese tonito, el listillo). C'est le contexte et l'intonation qui tranchent, comme « mon petit » en français.", "examples": ["Un cafecito = un petit café (tendresse)", "No me hables con ese tonito = Ne me parle pas sur ce ton", "¡Qué trabajito! = Quel « petit » boulot ! (ironique)"], "session": "8 octobre 2026"},
  {"id": "es-pedir-subj", "lang": "es", "theme": "Temps verbaux", "title": "Subjonctif de pedir (e → i)", "rule": "Comment se conjugue « pedir » au subjonctif présent ?", "details": "pedir change son radical e → i à toutes les personnes du subjonctif présent (comme servir, repetir, seguir).", "examples": ["pida, pidas, pida, pidamos, pidáis, pidan", "Espero que me pida salir. = J'espère qu'il me demandera de sortir avec lui.", "Que te sirva de lección. (servir → sirva)"], "session": "8 octobre 2026"},
  {"id": "es-pronom-colle", "lang": "es", "theme": "Pronoms", "title": "Pronom collé à l'infinitif et à l'impératif", "rule": "Où placer le pronom avec un infinitif ou un impératif affirmatif ?", "details": "Comme avec le gérondif, le pronom se colle à la fin de l'infinitif et de l'impératif affirmatif. Il faut parfois un accent écrit pour garder la syllabe tonique. À l'impératif négatif, il repasse devant.", "examples": ["Quiero decirte algo. (infinitif)", "Súmale que… · Dime · Hazlo (impératif)", "Dámelo (accent ajouté) · No me lo des (négatif)"], "session": "8 octobre 2026"},
  {"id": "en-parole-faux-ami", "lang": "en", "theme": "Faux amis", "title": "parole ≠ parole", "rule": "Que signifie « parole » en anglais ?", "details": "En anglais, parole = libération conditionnelle. Le sens français (« parole ») se dit word ou speech. À distinguer aussi de probation (sursis avec mise à l'épreuve, sans prison).", "examples": ["He was released on parole. = Il a été libéré sous conditionnelle.", "the parole board = la commission des libérations conditionnelles", "You have my word. = Tu as ma parole."], "session": "8 octobre 2026"},
];

// ═══════════════════════════════════════════════
// GRAMMAR SRS — SM-2 for rules, separate from word SRS
// ═══════════════════════════════════════════════
function grammarSrsLoad() {
  return JSON.parse(localStorage.getItem('grammar_srs') || '{}');
}
function grammarSrsSave(data) {
  localStorage.setItem('grammar_srs', JSON.stringify(data));
}
function grammarSrsInit(ruleId) {
  const data = grammarSrsLoad();
  if(!data[ruleId]) {
    data[ruleId] = { ef: 2.5, interval: 0, reps: 0, due: Date.now() };
    grammarSrsSave(data);
  }
}
function grammarSrsGrade(ruleId, grade) {
  const data = grammarSrsLoad();
  if(!data[ruleId]) data[ruleId] = { ef: 2.5, interval: 0, reps: 0, due: Date.now() };
  srsUpdate(data[ruleId], grade, 'g:' + ruleId);
  grammarSrsSave(data);
}
function grammarSrsIsDue(ruleId) {
  const data = grammarSrsLoad();
  const card = data[ruleId];
  if(!card) return true; // never reviewed = due
  const now = new Date();
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
  return card.due <= endOfToday;
}
function grammarSrsDueCount() {
  return GRAMMAR_RULES.filter(r => grammarSrsIsDue(r.id)).length;
}

// ═══════════════════════════════════════════════
// GRAMMAR JOURNAL — centralized view
// ═══════════════════════════════════════════════
let grammarFilter = { lang: 'all', theme: 'all' };
let grammarReviewQueue = [];
let grammarReviewIdx = 0;
let grammarRevealed = false;

function openGrammarJournal() {
  renderGrammarJournal();
  showScreen('screen-grammar');
}

function renderGrammarJournal() {
  const container = document.getElementById('grammar-content');
  if(!container) return;

  // Filter rules
  let rules = GRAMMAR_RULES.slice();
  if(grammarFilter.lang !== 'all') rules = rules.filter(r => r.lang === grammarFilter.lang);
  if(grammarFilter.theme !== 'all') rules = rules.filter(r => r.theme === grammarFilter.theme);

  // Group by theme within language
  const grouped = {};
  rules.forEach(r => {
    const key = `${r.lang}|${r.theme}`;
    if(!grouped[key]) grouped[key] = [];
    grouped[key].push(r);
  });

  const langNames = { es: '🇪🇸 Espagnol', ln: '🇨🇩 Lingala', en: '🇬🇧 Anglais' };
  const langColors = { es: '#ff6b1a', ln: '#007FFF', en: '#4cc9f0' };

  // Compute due count
  const dueCount = grammarSrsDueCount();
  const totalCount = GRAMMAR_RULES.length;

  // Available themes for filter
  const allThemes = [...new Set(GRAMMAR_RULES.map(r => r.theme))];

  let html = `
    <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.5rem;align-items:center;justify-content:space-between">
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;align-items:center">
        <span style="font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em;margin-right:.3rem">Langue</span>
        <button class="grammar-filter-btn ${grammarFilter.lang==='all'?'active':''}" onclick="setGrammarFilter('lang','all')">Toutes</button>
        <button class="grammar-filter-btn ${grammarFilter.lang==='es'?'active':''}" onclick="setGrammarFilter('lang','es')" style="--f:#ff6b1a">🇪🇸 ES</button>
        <button class="grammar-filter-btn ${grammarFilter.lang==='ln'?'active':''}" onclick="setGrammarFilter('lang','ln')" style="--f:#007FFF">🇨🇩 LN</button>
        <button class="grammar-filter-btn ${grammarFilter.lang==='en'?'active':''}" onclick="setGrammarFilter('lang','en')" style="--f:#4cc9f0">🇬🇧 EN</button>
      </div>
      <div style="display:flex;gap:.5rem;align-items:center">
        <button onclick="startGrammarReview()" style="background:linear-gradient(135deg,#a855f7,#ec4899);border:none;color:#fff;padding:.6rem 1.1rem;border-radius:10px;font-family:'Unbounded',sans-serif;font-size:.78rem;font-weight:700;cursor:pointer;box-shadow:0 4px 16px rgba(168,85,247,.4)">
          🧠 Réviser ${dueCount>0?`(${dueCount})`:''}
        </button>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.5rem">
      <span style="font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em;margin-right:.3rem;align-self:center">Thème</span>
      <button class="grammar-filter-btn ${grammarFilter.theme==='all'?'active':''}" onclick="setGrammarFilter('theme','all')">Tous</button>
      ${allThemes.map(t => `<button class="grammar-filter-btn ${grammarFilter.theme===t?'active':''}" onclick="setGrammarFilter('theme','${t}')">${t}</button>`).join('')}
    </div>
    <div style="color:var(--muted);font-size:.78rem;margin-bottom:1rem">${rules.length} règles affichées · ${dueCount} à réviser aujourd'hui · ${totalCount} au total</div>
  `;

  if(rules.length === 0) {
    html += `<div style="text-align:center;padding:3rem;color:var(--muted)">Aucune règle avec ces filtres.</div>`;
  }

  // Render grouped
  Object.entries(grouped).forEach(([key, groupRules]) => {
    const [lang, theme] = key.split('|');
    const color = langColors[lang];
    html += `
      <div style="margin-bottom:2rem">
        <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.8rem">
          <div style="width:4px;height:22px;background:${color};border-radius:2px;box-shadow:0 0 8px ${color}"></div>
          <div style="font-family:'Unbounded',sans-serif;font-size:.92rem;color:var(--text)">${langNames[lang]} <span style="color:var(--muted);font-weight:400">· ${theme}</span></div>
        </div>
        <div style="display:grid;gap:.6rem">
    `;
    groupRules.forEach(r => {
      const srs = grammarSrsLoad()[r.id];
      const isDue = grammarSrsIsDue(r.id);
      const neverReviewed = !srs || srs.reps === 0;
      const badgeHtml = neverReviewed
        ? `<span style="background:rgba(0,229,255,.15);color:var(--neon-cyan);padding:.2rem .5rem;border-radius:999px;font-size:.62rem;font-weight:700">NOUVEAU</span>`
        : isDue
          ? `<span style="background:rgba(255,23,68,.15);color:var(--error);padding:.2rem .5rem;border-radius:999px;font-size:.62rem;font-weight:700">À RÉVISER</span>`
          : `<span style="background:rgba(0,255,157,.1);color:var(--success);padding:.2rem .5rem;border-radius:999px;font-size:.62rem;font-weight:700">OK · ${srs.reps}×</span>`;

      html += `
        <div onclick="openGrammarRule('${r.id}')" style="background:linear-gradient(135deg,rgba(255,255,255,.03),rgba(255,255,255,.01));border:1px solid rgba(255,255,255,.08);border-left:3px solid ${color};border-radius:12px;padding:.9rem 1rem;cursor:pointer;transition:all .2s" onmouseover="this.style.background='rgba(255,255,255,.06)';this.style.transform='translateX(2px)'" onmouseout="this.style.background='';this.style.transform=''">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.8rem">
            <div style="flex:1;min-width:0">
              <div style="font-weight:700;color:${color};font-size:.92rem;margin-bottom:.3rem">${r.title}</div>
              <div style="color:var(--muted);font-size:.75rem;line-height:1.5">${r.rule}</div>
              <div style="color:var(--muted);font-size:.65rem;margin-top:.4rem;opacity:.6">Vu le ${r.session}</div>
            </div>
            ${badgeHtml}
          </div>
        </div>
      `;
    });
    html += `</div></div>`;
  });

  container.innerHTML = html;
}

function setGrammarFilter(key, value) {
  grammarFilter[key] = value;
  renderGrammarJournal();
}

function openGrammarRule(ruleId) {
  const rule = GRAMMAR_RULES.find(r => r.id === ruleId);
  if(!rule) return;
  const langNames = { es: '🇪🇸 Espagnol', ln: '🇨🇩 Lingala', en: '🇬🇧 Anglais' };
  const langColors = { es: '#ff6b1a', ln: '#007FFF', en: '#4cc9f0' };
  const color = langColors[rule.lang];
  const srs = grammarSrsLoad()[rule.id];
  const srsInfo = srs
    ? `${srs.reps} révision${srs.reps>1?'s':''} · intervalle ${srs.interval}j · due ${srsFormatDueDate(srs.due)}`
    : 'Jamais révisée';

  document.getElementById('grammar-modal-body').innerHTML = `
    <div style="margin-bottom:.6rem">
      <span style="background:rgba(255,255,255,.08);padding:.25rem .6rem;border-radius:999px;font-size:.65rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em">${langNames[rule.lang]} · ${rule.theme}</span>
    </div>
    <h3 style="color:${color};font-family:'Unbounded',sans-serif;font-size:1.1rem;margin-bottom:1rem">${rule.title}</h3>
    <div style="background:rgba(255,255,255,.03);border-left:3px solid ${color};padding:.8rem 1rem;border-radius:0 10px 10px 0;margin-bottom:1rem">
      <div style="font-size:.68rem;color:var(--muted);text-transform:uppercase;letter-spacing:.15em;margin-bottom:.4rem">Question</div>
      <div style="font-size:.92rem;line-height:1.5">${rule.rule}</div>
    </div>
    <div style="margin-bottom:1rem">
      <div style="font-size:.68rem;color:var(--muted);text-transform:uppercase;letter-spacing:.15em;margin-bottom:.4rem">Règle</div>
      <div style="font-size:.88rem;line-height:1.6;color:var(--text)">${rule.details}</div>
    </div>
    <div style="margin-bottom:1.2rem">
      <div style="font-size:.68rem;color:var(--muted);text-transform:uppercase;letter-spacing:.15em;margin-bottom:.5rem">Exemples</div>
      <div style="display:flex;flex-direction:column;gap:.4rem">
        ${rule.examples.map(ex => `<div style="background:rgba(0,0,0,.3);padding:.5rem .8rem;border-radius:8px;font-size:.82rem;line-height:1.5;border-left:2px solid ${color}">${ex}</div>`).join('')}
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:1rem;border-top:1px solid rgba(255,255,255,.08);font-size:.72rem;color:var(--muted)">
      <span>Vu le ${rule.session}</span>
      <span>${srsInfo}</span>
    </div>
    <button onclick="closeGrammarModal();startGrammarReview('${rule.id}')" style="width:100%;margin-top:1rem;background:linear-gradient(135deg,#a855f7,#ec4899);border:none;color:#fff;padding:.8rem;border-radius:10px;font-family:'Unbounded',sans-serif;font-size:.82rem;font-weight:700;cursor:pointer">🧠 Réviser cette règle maintenant</button>
  `;
  document.getElementById('grammar-modal').style.display = 'flex';
}

function closeGrammarModal() {
  document.getElementById('grammar-modal').style.display = 'none';
}

// ─── Grammar review mode ───
function startGrammarReview(singleRuleId) {
  if(singleRuleId) {
    grammarReviewQueue = [GRAMMAR_RULES.find(r => r.id === singleRuleId)].filter(Boolean);
  } else {
    // Apply current filters to the review queue
    let pool = GRAMMAR_RULES.filter(r => grammarSrsIsDue(r.id));
    if(grammarFilter.lang !== 'all') pool = pool.filter(r => r.lang === grammarFilter.lang);
    if(grammarFilter.theme !== 'all') pool = pool.filter(r => r.theme === grammarFilter.theme);
    grammarReviewQueue = pool.sort(() => Math.random() - 0.5);
  }
  if(grammarReviewQueue.length === 0) {
    showToast('Aucune règle à réviser maintenant 👌', 'correct-toast');
    return;
  }
  grammarReviewIdx = 0;
  grammarRevealed = false;
  showScreen('screen-grammar-review');
  renderGrammarReviewCard();
}

function renderGrammarReviewCard() {
  if(grammarReviewIdx >= grammarReviewQueue.length) {
    // Done
    document.getElementById('grammar-review-content').innerHTML = `
      <div style="text-align:center;padding:3rem 1rem">
        <div style="font-size:4rem;margin-bottom:1rem">🎉</div>
        <div style="font-family:'Unbounded',sans-serif;font-size:1.4rem;margin-bottom:.6rem">Session terminée !</div>
        <div style="color:var(--muted);font-size:.9rem;margin-bottom:2rem">${grammarReviewQueue.length} règle${grammarReviewQueue.length>1?'s':''} révisée${grammarReviewQueue.length>1?'s':''}</div>
        <button onclick="openGrammarJournal()" style="background:linear-gradient(135deg,#a855f7,#ec4899);border:none;color:#fff;padding:.9rem 1.6rem;border-radius:12px;font-family:'Unbounded',sans-serif;font-size:.85rem;font-weight:700;cursor:pointer">📘 Retour au journal</button>
      </div>
    `;
    confetti('medium');
    haptic('success');
    return;
  }

  const rule = grammarReviewQueue[grammarReviewIdx];
  const langColors = { es: '#ff6b1a', ln: '#007FFF', en: '#4cc9f0' };
  const langNames = { es: '🇪🇸 Espagnol', ln: '🇨🇩 Lingala', en: '🇬🇧 Anglais' };
  const color = langColors[rule.lang];
  const srs = grammarSrsLoad()[rule.id] || { ef: 2.5, interval: 0, reps: 0 };

  // Grade intervals preview
  const intervals = [0,1,2,3].map(g => srsFormatInterval(srs, g, 'g:' + rule.id));

  document.getElementById('grammar-review-content').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;color:var(--muted);font-size:.8rem">
      <span>${grammarReviewIdx + 1} / ${grammarReviewQueue.length}</span>
      <span>${langNames[rule.lang]} · ${rule.theme}</span>
    </div>
    <div onclick="revealGrammarRule()" style="background:linear-gradient(135deg,rgba(0,0,0,.75),rgba(0,0,0,.9)),linear-gradient(135deg,${color} 0%,${color}99 100%);border:2px solid ${color}88;border-radius:20px;padding:2rem 1.4rem;cursor:pointer;min-height:380px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:1.2rem;box-shadow:0 12px 40px rgba(0,0,0,.55)">
      <div style="font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.5);text-align:center">${rule.title}</div>
      <div style="font-size:clamp(1rem,3vw,1.4rem);color:#fff;text-align:center;line-height:1.5;font-weight:600;text-shadow:0 2px 12px rgba(0,0,0,.5)">${rule.rule}</div>
      <div id="grammar-back" style="display:none;width:100%;border-top:1px solid rgba(255,255,255,.2);padding-top:1rem;margin-top:.5rem">
        <div style="font-size:.68rem;letter-spacing:.15em;text-transform:uppercase;color:${color};margin-bottom:.6rem;text-align:center">📖 Réponse</div>
        <div style="font-size:.85rem;line-height:1.6;color:#fff;margin-bottom:1rem">${rule.details}</div>
        <div style="display:flex;flex-direction:column;gap:.3rem">
          ${rule.examples.map(ex => `<div style="background:rgba(0,0,0,.5);padding:.5rem .7rem;border-radius:6px;font-size:.76rem;color:#fff;border-left:2px solid ${color}">${ex}</div>`).join('')}
        </div>
      </div>
      <div id="grammar-tap-hint" style="font-size:.72rem;color:rgba(255,255,255,.5)">↓ Tap pour révéler</div>
    </div>
    <div id="grammar-grade-area" style="display:none;margin-top:1rem">
      <div style="text-align:center;font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.15em;margin-bottom:.8rem">Comment c'était ?</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem">
        <button class="srs-grade-btn srs-grade-again" onclick="gradeGrammarRule(0)">Encore<small>${intervals[0]}</small></button>
        <button class="srs-grade-btn srs-grade-hard" onclick="gradeGrammarRule(1)">Difficile<small>${intervals[1]}</small></button>
        <button class="srs-grade-btn srs-grade-good" onclick="gradeGrammarRule(2)">Bien<small>${intervals[2]}</small></button>
        <button class="srs-grade-btn srs-grade-easy" onclick="gradeGrammarRule(3)">Facile<small>${intervals[3]}</small></button>
      </div>
    </div>
  `;
  grammarRevealed = false;
}

function revealGrammarRule() {
  if(grammarRevealed) return;
  grammarRevealed = true;
  document.getElementById('grammar-back').style.display = 'block';
  document.getElementById('grammar-tap-hint').style.display = 'none';
  document.getElementById('grammar-grade-area').style.display = 'block';
  haptic('light');
}

function gradeGrammarRule(grade) {
  const rule = grammarReviewQueue[grammarReviewIdx];
  grammarSrsGrade(rule.id, grade);
  haptic(grade === 0 ? 'warning' : 'success');
  grammarReviewIdx++;
  renderGrammarReviewCard();
}

const JOURNAL_SESSIONS = [
  { date: "13 nov. 2026", label: "Ajouts du jour",
    en: [
      ["breach", "manquement, violation (d'un contrat, d'une clause) · to breach : enfreindre", "Any breach of the agreement allows us to terminate the factoring contract.", "Tout manquement à la convention nous permet de résilier le contrat d'affacturage."],
    ] },
];

function openJournal(lang) {
  const titles = { es:'🇪🇸 Journal — Espagnol', ln:'🇨🇩 Journal — Lingala', en:'🇬🇧 Journal — Anglais' };
  document.getElementById('journal-title').textContent = titles[lang] || '📅 Journal des mots';
  renderJournal(lang);
  showScreen('screen-journal');
}

function renderJournal(lang) {
  lang = lang || 'es';
  const cont = document.getElementById('journal-content');
  const colors = { es:'var(--accent)', ln:'var(--success)', en:'#4cc9f0' };
  const color = colors[lang] || 'var(--accent)';
  const colorRgb = { es:'255,77,109', ln:'0,200,150', en:'76,201,240' }[lang] || '255,77,109';

  const sessions = JOURNAL_SESSIONS.map(s => {
    const mots = lang === 'es' ? (s.es || s.mots || [])
               : lang === 'ln' ? (s.ln || [])
               : lang === 'en' ? (s.en || [])
               : [];
    return { ...s, mots };
  }).filter(s => s.mots.length > 0);

  if(sessions.length === 0) {
    cont.innerHTML = `<div style="text-align:center;padding:3rem 1rem;color:var(--muted)">
      <div style="font-size:3rem;margin-bottom:.8rem;opacity:.4">📭</div>
      <div style="font-family:'Unbounded',sans-serif">Aucun mot pour cette langue</div>
    </div>`;
    return;
  }

  // Total stats
  const totalWords = sessions.reduce((sum, s) => sum + s.mots.length, 0);
  const lastDate = sessions[sessions.length - 1].date;

  const headerStats = `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem;margin-bottom:1.5rem;animation:fadeIn .4s ease">
      <div style="background:linear-gradient(135deg,rgba(${colorRgb},.15),rgba(${colorRgb},.05));border:1.5px solid rgba(${colorRgb},.3);border-radius:14px;padding:.9rem .5rem;text-align:center">
        <div style="font-family:'Unbounded',sans-serif;font-size:1.6rem;color:${color};line-height:1">${totalWords}</div>
        <div style="font-size:.65rem;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;margin-top:.3rem">Mots</div>
      </div>
      <div style="background:linear-gradient(135deg,rgba(${colorRgb},.15),rgba(${colorRgb},.05));border:1.5px solid rgba(${colorRgb},.3);border-radius:14px;padding:.9rem .5rem;text-align:center">
        <div style="font-family:'Unbounded',sans-serif;font-size:1.6rem;color:${color};line-height:1">${sessions.length}</div>
        <div style="font-size:.65rem;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;margin-top:.3rem">Sessions</div>
      </div>
      <div style="background:linear-gradient(135deg,rgba(${colorRgb},.15),rgba(${colorRgb},.05));border:1.5px solid rgba(${colorRgb},.3);border-radius:14px;padding:.9rem .5rem;text-align:center">
        <div style="font-family:'Unbounded',sans-serif;font-size:.95rem;color:${color};line-height:1.1;padding-top:.2rem">${lastDate.split(' ').slice(0,2).join(' ')}</div>
        <div style="font-size:.65rem;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;margin-top:.4rem">Dernier ajout</div>
      </div>
    </div>`;

  // Sessions as expandable gallery cards
  const sessionCards = sessions.reverse().map((s, idx) => {
    const motsHtml = s.mots.map(([w, t], i) => `
      <div class="journal-word-chip${ficheFind(lang, w) ? ' has-fiche' : ''}" ${ficheFind(lang, w) ? `role="button" tabindex="0" onclick="openFiche('${lang}', this.dataset.w)" data-w="${String(w).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"` : ''} style="
        background: rgba(${colorRgb},.08);
        border: 1px solid rgba(${colorRgb},.2);
        border-radius: 10px;
        padding: .5rem .75rem;
        display: flex; align-items: center; justify-content: space-between;
        gap: .5rem; font-size: .78rem;
        animation: fadeIn .3s ease ${i * 0.02}s both;
        transition: all .2s;
      ">
        <span style="color:${color};font-weight:700;flex-shrink:0">${w}</span>
        <span style="color:var(--muted);font-size:.72rem;text-align:right;line-height:1.3">${t}</span>
      </div>`).join('');

    return `
    <div class="journal-session-card" id="js-${idx}" style="
      background: linear-gradient(135deg, var(--surface) 0%, var(--surface2) 100%);
      border: 1.5px solid var(--border);
      border-radius: 18px;
      padding: 1.2rem 1.1rem;
      margin-bottom: 1rem;
      box-shadow: 0 4px 16px rgba(0,0,0,.15);
      transition: all .3s cubic-bezier(.2,.9,.3,1.1);
      animation: fadeIn .4s ease ${idx * 0.05}s both;
    ">
      <div onclick="toggleJournalSession(${idx})" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap">
        <div style="flex:1;min-width:0">
          <div style="font-family:'Unbounded',sans-serif;font-size:.95rem;color:${color};margin-bottom:.3rem;display:flex;align-items:center;gap:.5rem">
            <span style="width:8px;height:8px;border-radius:50%;background:${color};box-shadow:0 0 10px ${color}">​</span>
            ${s.date}
          </div>
          <div style="font-size:.75rem;color:var(--muted);letter-spacing:.05em">${s.label}</div>
        </div>
        <div style="display:flex;align-items:center;gap:.6rem">
          <div style="background:${color};color:#fff;font-family:'Unbounded',sans-serif;font-size:.7rem;padding:.25rem .65rem;border-radius:999px;font-weight:700">${s.mots.length}</div>
          <div class="journal-chevron" style="font-size:1rem;color:var(--muted);transition:transform .3s">▾</div>
        </div>
      </div>
      <div class="journal-session-body" style="display:none;margin-top:1rem;animation:fadeIn .3s ease">
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:.4rem">
          ${motsHtml}
        </div>
        ${s.alertes && s.alertes.length > 0 && lang === 'es' ? `
        <div style="margin-top:1rem;padding:.75rem 1rem;background:rgba(255,214,10,.07);border:1px solid rgba(255,214,10,.2);border-radius:10px">
          <div style="font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--accent2);margin-bottom:.5rem">⚠️ Grammaire à venir</div>
          <div style="font-size:.78rem;color:var(--muted);line-height:1.8">
            ${s.alertes.map(([k,v]) => `<strong style="color:var(--text)">${k}</strong> — ${v}`).join('<br>')}
          </div>
        </div>` : ''}
      </div>
    </div>`;
  }).join('');

  cont.innerHTML = headerStats + sessionCards;

  // Auto-expand the most recent session
  if(sessions.length > 0) {
    setTimeout(() => toggleJournalSession(0), 100);
  }
}

function toggleJournalSession(idx) {
  const card = document.getElementById(`js-${idx}`);
  if(!card) return;
  const body = card.querySelector('.journal-session-body');
  const chevron = card.querySelector('.journal-chevron');
  const isOpen = body.style.display !== 'none';
  body.style.display = isOpen ? 'none' : 'block';
  chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
}
