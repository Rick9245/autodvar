// ─── AutoDvar — Translations (FR · HE · EN · ES) ──────────────────────────────

export const LANGUAGES = [
  { code: "fr", label: "FR", flag: "🇫🇷", name: "Français", dir: "ltr" },
  { code: "he", label: "עב", flag: "🇮🇱", name: "עברית",   dir: "rtl" },
  { code: "en", label: "EN", flag: "🇬🇧", name: "English",  dir: "ltr" },
  { code: "es", label: "ES", flag: "🇪🇸", name: "Español",  dir: "ltr" },
];

export const T = {
  fr: {
    appSub:       "Paracha de la semaine",
    thisShabbat:  "Ce Chabbat",
    calendar:     "Calendrier",
    dvarTorah:    "Dvar Torah",
    parasha:      "Paracha",
    doubleParasha:"Double Paracha",
    generate:     "✨ Générer le Dvar Torah",
    reread:       "📖 Relire le Dvar Torah",
    generating:   "Rédaction en cours…",
    ravWriting:   "Le Rav rédige votre Dvar Torah…",
    newVersion:   "🔄 Nouvelle version",
    retry:        "Réessayer",
    nextReadings: "Prochaines lectures",
    upNext:       "↑ prochain",
    noData:       "Aucune donnée pour",
    loading:      "Chargement du calendrier hébraïque…",
    loadingYear:  "Chargement de",
    generateFor:  "Générez le Dvar Torah pour",
    keyVerse:     "Verset clé",
    disclaimer:   "Ce Dvar Torah est généré par IA à partir de la tradition rabbinique et hassidique. Consultez les textes originaux — Mikraot Guedolot, Tanya, Sfat Emet.",
    calNotice:    "Calendrier hébraïque via Hebcal.com (Diaspora) · Dvar Torah généré par IA",
    shareCard:    "Partager sur WhatsApp",
    generateCard: "Générer la carte",
    generatingCard:"Création de la carte…",
    shareWA:      "Partager",
  },
  he: {
    appSub:       "פרשת השבוע",
    thisShabbat:  "שבת זו",
    calendar:     "לוח שנה",
    dvarTorah:    "דבר תורה",
    parasha:      "פרשה",
    doubleParasha:"פרשה כפולה",
    generate:     "✨ צור דבר תורה",
    reread:       "📖 קרא שוב",
    generating:   "כותב…",
    ravWriting:   "הרב כותב את דבר התורה…",
    newVersion:   "🔄 גרסה חדשה",
    retry:        "נסה שנית",
    nextReadings: "הפרשות הבאות",
    upNext:       "↑ הבא",
    noData:       "אין נתונים לשנת",
    loading:      "טוען את לוח השנה העברי…",
    loadingYear:  "טוען",
    generateFor:  "צור דבר תורה לפרשת",
    keyVerse:     "פסוק מרכזי",
    disclaimer:   "דבר תורה זה נוצר על ידי בינה מלאכותית על בסיס מקורות הלכתיים וחסידיים. יש לבדוק את המקורות במקרא גדולות, תניא, שפת אמת.",
    calNotice:    "לוח שנה עברי באמצעות Hebcal.com",
    shareCard:    "שתף בוואטסאפ",
    generateCard: "צור כרטיס",
    generatingCard:"יוצר…",
    shareWA:      "שתף",
  },
  en: {
    appSub:       "Weekly Parasha",
    thisShabbat:  "This Shabbat",
    calendar:     "Calendar",
    dvarTorah:    "Dvar Torah",
    parasha:      "Parasha",
    doubleParasha:"Double Parasha",
    generate:     "✨ Generate Dvar Torah",
    reread:       "📖 Read Again",
    generating:   "Writing…",
    ravWriting:   "The Rabbi is composing your Dvar Torah…",
    newVersion:   "🔄 New Version",
    retry:        "Retry",
    nextReadings: "Upcoming Readings",
    upNext:       "↑ next",
    noData:       "No data for",
    loading:      "Loading Hebrew calendar…",
    loadingYear:  "Loading",
    generateFor:  "Generate Dvar Torah for",
    keyVerse:     "Key Verse",
    disclaimer:   "This Dvar Torah is AI-generated from classical rabbinic and Hasidic sources. Please verify references in original texts — Mikraot Gedolot, Tanya, Sfat Emet.",
    calNotice:    "Hebrew calendar via Hebcal.com (Diaspora) · AI-generated Dvar Torah",
    shareCard:    "Share on WhatsApp",
    generateCard: "Generate card",
    generatingCard:"Creating card…",
    shareWA:      "Share",
  },
  es: {
    appSub:       "Parashá de la semana",
    thisShabbat:  "Este Shabat",
    calendar:     "Calendario",
    dvarTorah:    "Dvar Torá",
    parasha:      "Parashá",
    doubleParasha:"Parashá doble",
    generate:     "✨ Generar Dvar Torá",
    reread:       "📖 Volver a leer",
    generating:   "Redactando…",
    ravWriting:   "El Rav está redactando tu Dvar Torá…",
    newVersion:   "🔄 Nueva versión",
    retry:        "Reintentar",
    nextReadings: "Próximas lecturas",
    upNext:       "↑ próxima",
    noData:       "Sin datos para",
    loading:      "Cargando el calendario hebreo…",
    loadingYear:  "Cargando",
    generateFor:  "Generar Dvar Torá para",
    keyVerse:     "Versículo clave",
    disclaimer:   "Este Dvar Torá es generado por IA a partir de fuentes rabínicas y jasídicas clásicas. Verifique las referencias en los textos originales — Mikraot Guedolot, Tanya, Sfat Emet.",
    calNotice:    "Calendario hebreo vía Hebcal.com (Diáspora) · Dvar Torá generado por IA",
    shareCard:    "Compartir en WhatsApp",
    generateCard: "Generar tarjeta",
    generatingCard:"Creando tarjeta…",
    shareWA:      "Compartir",
  },
};

// ─── Language-specific prompt builders ────────────────────────────────────────
export function buildPrompt(p, lang = "fr") {
  const instructions = {
    fr: {
      intro: `Tu es un rabbin érudit, chaleureux et pédagogue — dans la lignée du Rav Kook, du Rabbi de Loubavitch et du Rav Sitruk. Tu t'adresses à des francophones pas nécessairement pratiquants.`,
      on: "sur",
      textTitle: "**Le texte**",
      teachTitle: "**L'enseignement**",
      hassidicTitle: "**L'éclairage hassidique**",
      lifeTitle: "**Pour notre vie**",
      finalTitle: "**Chabbat Chalom !**",
      textInstr: "En 2 phrases, présente le passage central. Cite le verset en format (Livre chapitre:verset).",
      teachInstr: `Développe avec 2 commentateurs classiques : Rachi, Ramban, Ibn Ezra, Sforno, Or Ha'Haïm, Kli Yakar, Baal HaTourim, Malbim, Netziv. Nomme chacun et son enseignement précis.`,
      hassidicInstr: `Un enseignement hassidique précis : Tanya (Likoutey Amarim, chapitre), Likoutey Moharan (n°), Sfat Emet, Kedouchat Lévi, Noam Elimélekh, Torah Or, Likoutey Si'hot. Nomme l'œuvre et le passage.`,
      lifeInstr: "Parallèle subtil avec la vie contemporaine. Court, percutant, sans moralisme.",
      rules: `RÈGLES : 320–380 mots · Sources réelles uniquement · Versets (Livre X:Y) · Parler au "nous" · Ton inspirant et accessible`,
      themes: "Thèmes",
    },
    he: {
      intro: `אתה רב בקיא, חם ומחנך — בסגנון הרב קוק, האדמו"ר מלובביץ' והרב סיטרוק. אתה פונה לדוברי עברית שאינם בהכרח שומרי מצוות.`,
      on: "על",
      textTitle: "**הפסוק**",
      teachTitle: "**הלימוד**",
      hassidicTitle: "**האור החסידי**",
      lifeTitle: "**לחיינו**",
      finalTitle: "**שבת שלום!**",
      textInstr: "ב-2 משפטים, הצג את הקטע המרכזי. ציין את הפסוק בפורמט (ספר פרק:פסוק).",
      teachInstr: `פתח עם 2 מפרשים קלאסיים: רש\"י, רמב\"ן, ר' אברהם אבן עזרא, ספורנו, אור החיים, כלי יקר, בעל הטורים, מלבי\"ם, נציב. ציין כל אחד ואת פירושו על הפסוק.`,
      hassidicInstr: `לימוד חסידי אחד: תניא (לקוטי אמרים, פרק מסוים), לקוטי מוהר\"ן, שפת אמת, קדושת לוי, נועם אלימלך, תורה אור, לקוטי שיחות. ציין את המקור והפסקה.`,
      lifeInstr: "קשר עדין לחיי היום יום של ימינו. קצר, חד, ללא מוסר השכל.",
      rules: `כללים: 320–380 מילים · מקורות אמיתיים בלבד · פסוקים בפורמט (ספר פרק:פסוק) · גוף ראשון רבים · טון מעורר השראה`,
      themes: "נושאים",
    },
    en: {
      intro: `You are a learned, warm and pedagogical rabbi — in the tradition of Rav Kook, the Lubavitcher Rebbe and Rav Sitruk. You speak to English speakers who may not be observant.`,
      on: "on",
      textTitle: "**The Text**",
      teachTitle: "**The Teaching**",
      hassidicTitle: "**The Hasidic Lens**",
      lifeTitle: "**For Our Lives**",
      finalTitle: "**Shabbat Shalom!**",
      textInstr: "In 2 sentences, introduce the central passage. Cite the verse as (Book chapter:verse).",
      teachInstr: `Develop with 2 classical commentators: Rashi, Ramban, Ibn Ezra, Sforno, Or HaChaim, Kli Yakar, Baal HaTurim, Malbim, Netziv. Name each one and their specific teaching on this passage.`,
      hassidicInstr: `One precise Hasidic teaching from: Tanya (Likutei Amarim, chapter), Likutei Moharan (number), Sfat Emet, Kedushat Levi, Noam Elimelech, Torah Or, Likutei Sichot. Name the work and passage.`,
      lifeInstr: "A subtle, non-preachy parallel to contemporary life. Short, punchy.",
      rules: `RULES: 320–380 words · Real sources only · Verses as (Book ch:v) · Use "we" · Inspiring and accessible tone`,
      themes: "Themes",
    },
    es: {
      intro: `Eres un rabino erudito, cálido y pedagógico — en la tradición del Rav Kook, el Rebe de Lubavitch y el Rav Sitruk. Te diriges a hispanohablantes que no son necesariamente observantes.`,
      on: "sobre",
      textTitle: "**El texto**",
      teachTitle: "**La enseñanza**",
      hassidicTitle: "**La luz jasídica**",
      lifeTitle: "**Para nuestra vida**",
      finalTitle: "**¡Shabat Shalom!**",
      textInstr: "En 2 frases, presenta el pasaje central. Cita el versículo en formato (Libro capítulo:versículo).",
      teachInstr: `Desarrolla con 2 comentaristas clásicos: Rashi, Ramban, Ibn Ezra, Sforno, Or HaJaím, Kli Yakar, Baal HaTurim, Malbim, Netziv. Nombra a cada uno y su enseñanza precisa.`,
      hassidicInstr: `Una enseñanza jasídica precisa de: Tania (Likutei Amarim, capítulo), Likutei Moharán (n°), Sfat Emet, Kedusat Leví, Noam Elimélej, Torá Or, Likutei Sijot. Nombra la obra y el pasaje.`,
      lifeInstr: "Un paralelo sutil con la vida contemporánea. Breve, contundente, sin moralizar.",
      rules: `REGLAS: 320–380 palabras · Solo fuentes reales · Versículos (Libro X:Y) · Hablar en "nosotros" · Tono inspirador y accesible`,
      themes: "Temas",
    },
  };

  const i = instructions[lang] || instructions.fr;

  return `${i.intro}

Rédige / Write / Escribe / כתוב un Dvar Torah ${i.on} **${p.nom}** (${p.livre}, ${p.ref}).

STRUCTURE OBLIGATOIRE :

**${p.nom}**

${i.textTitle}
${i.textInstr}

${i.teachTitle}
${i.teachInstr}

${i.hassidicTitle}
${i.hassidicInstr}

${i.lifeTitle}
${i.lifeInstr}

${i.finalTitle}

${i.rules}
${i.themes} : ${p.themes}`;
}
