// The reviewer area's words, one set per review language. The language comes from the reviewer's link.
// To add a language: copy a block, translate it, build its books with
//   node scripts/add-review-book.js <slug> <translations.json> --lang <code>
// and add the code to the invite form's list (LANGS below).
const fr = {
  name: 'français', area: 'Espace relecture', hello: (n) => `Bonjour ${n}`,
  welcome: 'Merci de relire nos histoires.', intro: 'Lisez comme un enfant, puis touchez une phrase pour la commenter.',
  thanks: "Merci, c'est bien enregistré.", prioTitle: "Abdallah aimerait votre avis d'abord", inEnglish: 'En anglais :',
  answered: 'Réponse envoyée. Vous pouvez en ajouter une autre.', yourVersionOpt: 'Votre version (facultatif)', yourView: 'Votre avis', send: 'Envoyer',
  books: 'Les livres', booksCount: (n) => `${n} livres en français`, book: 'Livre', pages: 'pages', readStory: "Lire l'histoire",
  soon: (list) => (list.length === 1 ? `Le livre ${list[0]} arrive bientôt.` : `Les livres ${list.slice(0, -1).join(', ')} et ${list[list.length - 1]} arrivent bientôt.`),
  toReview: 'À relire', finished: 'Terminé', inProgress: (s, t) => `En cours, ${s} pages sur ${t}`, nComments: (n) => `${n} commentaire${n > 1 ? 's' : ''}`,
  start: 'Commencer', again: 'Revoir', resume: 'Continuer',
  myBooks: 'Mes livres', pageWord: 'Page', pageOf: (p, t) => `Page ${p} sur ${t}`, mode: 'Mode', review: 'Relecture', reading: 'Lecture',
  commentPage: 'Commenter cette page', backToBooks: 'Retour à mes livres', storyPage: "Page de l'histoire",
  imgAlt: (n) => `Illustration de la page ${n}, avec le texte anglais`, noImage: "Pas d'image pour cette page.",
  tapHint: 'Touchez une phrase pour la commenter. Les phrases soulignées ont déjà un commentaire.',
  prev: 'Page précédente', next: 'Page suivante', hideEn: "Cacher l'anglais", showEn: "Afficher l'anglais",
  perfect: 'Parfaite', comments: 'Commentaires', commentThis: 'Commenter cette phrase', kindLegend: 'Type de commentaire',
  kinds: { correction: 'Correction', suggestion: 'Suggestion', question: 'Question' },
  yourVersion: 'Votre version', why: 'Pourquoi ? (facultatif)', whyHint: 'Par exemple : plus naturel pour un enfant de 5 ans',
  sendComment: 'Envoyer le commentaire', sent: 'Merci, commentaire envoyé à Abdallah.',
  pageDone: 'Page déjà validée, suivante', pagePerfect: 'Page parfaite, suivante', onPage: 'Sur cette page', none: "Aucun commentaire pour l'instant.",
  replied: 'Réponse reçue', accepted: 'Accepté', kept: 'Gardé tel quel', sentShort: 'Envoyé', abdallah: 'Abdallah :',
  expired: 'Lien expiré', expiredH: 'Ce lien a expiré.', expiredP: "Demandez un nouveau lien à Abdallah. Il vous l'enverra par courriel.",
  problem: 'Un problème', problemH: 'Un petit problème.', problemP: "Votre commentaire n'a peut-être pas été enregistré. Revenez en arrière et réessayez dans un instant."
};

const de = {
  name: 'Deutsch', area: 'Lektoratsbereich', hello: (n) => `Hallo ${n}`,
  welcome: 'Danke, dass Sie unsere Geschichten lesen.', intro: 'Lesen Sie wie ein Kind und tippen Sie dann auf einen Satz, um ihn zu kommentieren.',
  thanks: 'Danke, das ist gespeichert.', prioTitle: 'Abdallah möchte zuerst Ihre Meinung hören', inEnglish: 'Auf Englisch:',
  answered: 'Antwort gesendet. Sie können gern noch eine schreiben.', yourVersionOpt: 'Ihre Fassung (freiwillig)', yourView: 'Ihre Meinung', send: 'Senden',
  books: 'Die Bücher', booksCount: (n) => `${n} Bücher auf Deutsch`, book: 'Buch', pages: 'Seiten', readStory: 'Geschichte lesen',
  soon: (list) => (list.length === 1 ? `Buch ${list[0]} kommt bald.` : `Die Bücher ${list.slice(0, -1).join(', ')} und ${list[list.length - 1]} kommen bald.`),
  toReview: 'Noch zu lesen', finished: 'Fertig', inProgress: (s, t) => `In Arbeit, ${s} von ${t} Seiten`, nComments: (n) => `${n} Kommentar${n > 1 ? 'e' : ''}`,
  start: 'Beginnen', again: 'Noch einmal ansehen', resume: 'Weiterlesen',
  myBooks: 'Meine Bücher', pageWord: 'Seite', pageOf: (p, t) => `Seite ${p} von ${t}`, mode: 'Ansicht', review: 'Lektorat', reading: 'Lesen',
  commentPage: 'Diese Seite kommentieren', backToBooks: 'Zurück zu meinen Büchern', storyPage: 'Seite der Geschichte',
  imgAlt: (n) => `Bild von Seite ${n}, mit dem englischen Text`, noImage: 'Für diese Seite gibt es kein Bild.',
  tapHint: 'Tippen Sie auf einen Satz, um ihn zu kommentieren. Unterstrichene Sätze haben schon einen Kommentar.',
  prev: 'Vorige Seite', next: 'Nächste Seite', hideEn: 'Englisch ausblenden', showEn: 'Englisch anzeigen',
  perfect: 'Perfekt', comments: 'Kommentare', commentThis: 'Diesen Satz kommentieren', kindLegend: 'Art des Kommentars',
  kinds: { correction: 'Korrektur', suggestion: 'Vorschlag', question: 'Frage' },
  yourVersion: 'Ihre Fassung', why: 'Warum? (freiwillig)', whyHint: 'Zum Beispiel: natürlicher für ein fünfjähriges Kind',
  sendComment: 'Kommentar senden', sent: 'Danke, der Kommentar ist bei Abdallah angekommen.',
  pageDone: 'Seite schon bestätigt, weiter', pagePerfect: 'Seite perfekt, weiter', onPage: 'Auf dieser Seite', none: 'Noch keine Kommentare.',
  replied: 'Antwort erhalten', accepted: 'Übernommen', kept: 'Unverändert gelassen', sentShort: 'Gesendet', abdallah: 'Abdallah:',
  expired: 'Link abgelaufen', expiredH: 'Dieser Link ist abgelaufen.', expiredP: 'Bitten Sie Abdallah um einen neuen Link. Er schickt ihn Ihnen per E-Mail.',
  problem: 'Ein Problem', problemH: 'Ein kleines Problem.', problemP: 'Ihr Kommentar wurde vielleicht nicht gespeichert. Gehen Sie zurück und versuchen Sie es gleich noch einmal.'
};

const STRINGS = { fr, de };
const LANGS = { fr: 'French', de: 'German' };
const t = (lang) => STRINGS[lang] || fr;
module.exports = { t, LANGS, STRINGS };
