import { useState, useEffect, useCallback } from "react";
import SeyioSplash from "./SeyioSplash.jsx";
import { LANGUAGES, T, buildPrompt } from "./i18n.js";
import { VERSES } from "./verses.js";
import ShareCard from "./DvarCard.jsx";

// ─── Parashot ────────────────────────────────────────────────────────────────
const PARASHOT = {
  "Bereshit":{"livre":"Béréchit (Genèse)","ref":"1:1–6:8","heb":"בְּרֵאשִׁית","themes":"Création du monde, Adam et Ève, Caïn et Abel"},
  "Noach":{"livre":"Béréchit (Genèse)","ref":"6:9–11:32","heb":"נֹחַ","themes":"Le Déluge, l'arche, la tour de Babel"},
  "Lech-Lecha":{"livre":"Béréchit (Genèse)","ref":"12:1–17:27","heb":"לֶךְ־לְךָ","themes":"Appel d'Avraham, alliance, brit mila"},
  "Vayera":{"livre":"Béréchit (Genèse)","ref":"18:1–22:24","heb":"וַיֵּרָא","themes":"Les trois anges, Sodome, la Akéda"},
  "Chayei Sara":{"livre":"Béréchit (Genèse)","ref":"23:1–25:18","heb":"חַיֵּי שָׂרָה","themes":"Mort de Sara, Makhpéla, mariage d'Its'hak"},
  "Toldot":{"livre":"Béréchit (Genèse)","ref":"25:19–28:9","heb":"תּוֹלְדֹת","themes":"Ésaü et Jacob, bénédictions d'Its'hak"},
  "Vayetzei":{"livre":"Béréchit (Genèse)","ref":"28:10–32:3","heb":"וַיֵּצֵא","themes":"L'échelle de Jacob, Lavan, Rachel et Léa"},
  "Vayishlach":{"livre":"Béréchit (Genèse)","ref":"32:4–36:43","heb":"וַיִּשְׁלַח","themes":"Combat avec l'ange, nom Israël"},
  "Vayeshev":{"livre":"Béréchit (Genèse)","ref":"37:1–40:23","heb":"וַיֵּשֶׁב","themes":"Yossef et ses frères, les rêves, Tamar"},
  "Miketz":{"livre":"Béréchit (Genèse)","ref":"41:1–44:17","heb":"מִקֵּץ","themes":"Les rêves de Pharaon, Yossef vice-roi"},
  "Vayigash":{"livre":"Béréchit (Genèse)","ref":"44:18–47:27","heb":"וַיִּגַּשׁ","themes":"Yéhouda plaide, Yossef se révèle"},
  "Vayechi":{"livre":"Béréchit (Genèse)","ref":"47:28–50:26","heb":"וַיְחִי","themes":"Bénédictions de Jacob, mort de Jacob et Yossef"},
  "Shemot":{"livre":"Chémot (Exode)","ref":"1:1–6:1","heb":"שְׁמוֹת","themes":"Esclavage, naissance de Moïse, buisson ardent"},
  "Vaera":{"livre":"Chémot (Exode)","ref":"6:2–9:35","heb":"וָאֵרָא","themes":"Les sept premières plaies, Pharaon"},
  "Bo":{"livre":"Chémot (Exode)","ref":"10:1–13:16","heb":"בֹּא","themes":"Dernières plaies, Pessa'h, sortie d'Égypte"},
  "Beshalach":{"livre":"Chémot (Exode)","ref":"13:17–17:16","heb":"בְּשַׁלַּח","themes":"Kériat Yam Souf, Az Yashir, manne, Chabbat Chira"},
  "Yitro":{"livre":"Chémot (Exode)","ref":"18:1–20:23","heb":"יִתְרוֹ","themes":"Conseil de Yitro, don de la Torah, Dix Commandements"},
  "Mishpatim":{"livre":"Chémot (Exode)","ref":"21:1–24:18","heb":"מִשְׁפָּטִים","themes":"Lois civiles, Na'assé Venichma, alliance au Sinaï"},
  "Terumah":{"livre":"Chémot (Exode)","ref":"25:1–27:19","heb":"תְּרוּמָה","themes":"Offrandes pour le Michkan, Arche d'Alliance"},
  "Tetzaveh":{"livre":"Chémot (Exode)","ref":"27:20–30:10","heb":"תְּצַוֶּה","themes":"Vêtements du Cohen Gadol, consécration"},
  "Ki Tisa":{"livre":"Chémot (Exode)","ref":"30:11–34:35","heb":"כִּי תִשָּׂא","themes":"Demi-shekel, veau d'or, 13 attributs divins"},
  "Vayakhel":{"livre":"Chémot (Exode)","ref":"35:1–38:20","heb":"וַיַּקְהֵל","themes":"Construction du Michkan, Chabbat"},
  "Pekudei":{"livre":"Chémot (Exode)","ref":"38:21–40:38","heb":"פְקוּדֵי","themes":"Inventaire du Michkan, nuée divine"},
  "Vayakhel-Pekudei":{"livre":"Chémot (Exode)","ref":"35:1–40:38","heb":"וַיַּקְהֵל–פְקוּדֵי","themes":"Construction et inauguration du Michkan"},
  "Vayikra":{"livre":"Vayikra (Lévitique)","ref":"1:1–5:26","heb":"וַיִּקְרָא","themes":"Dieu appelle Moïse, système des sacrifices"},
  "Tzav":{"livre":"Vayikra (Lévitique)","ref":"6:1–8:36","heb":"צַו","themes":"Lois des sacrifices, consécration d'Aaron"},
  "Shemini":{"livre":"Vayikra (Lévitique)","ref":"9:1–11:47","heb":"שְּׁמִינִי","themes":"Huitième jour, Nadav et Avihou, cacherout"},
  "Tazria":{"livre":"Vayikra (Lévitique)","ref":"12:1–13:59","heb":"תַזְרִיעַ","themes":"Pureté après l'accouchement, tsaraat"},
  "Metzora":{"livre":"Vayikra (Lévitique)","ref":"14:1–15:33","heb":"מְּצֹרָע","themes":"Purification du lépreux, tsaraat des maisons"},
  "Tazria-Metzora":{"livre":"Vayikra (Lévitique)","ref":"12:1–15:33","heb":"תַזְרִיעַ–מְּצֹרָע","themes":"Pureté rituelle, tsaraat, parole et responsabilité"},
  "Achrei Mot":{"livre":"Vayikra (Lévitique)","ref":"16:1–18:30","heb":"אַחֲרֵי מוֹת","themes":"Service de Yom Kippour, interdits"},
  "Kedoshim":{"livre":"Vayikra (Lévitique)","ref":"19:1–20:27","heb":"קְדֹשִׁים","themes":"Sainteté, aime ton prochain"},
  "Achrei Mot-Kedoshim":{"livre":"Vayikra (Lévitique)","ref":"16:1–20:27","heb":"אַחֲרֵי מוֹת–קְדֹשִׁים","themes":"Yom Kippour, sainteté, aime ton prochain"},
  "Emor":{"livre":"Vayikra (Lévitique)","ref":"21:1–24:23","heb":"אֱמֹר","themes":"Lois des Cohanim, fêtes, Ner Tamid"},
  "Behar":{"livre":"Vayikra (Lévitique)","ref":"25:1–26:2","heb":"בְּהַר","themes":"Chémita, Jubilé, justice sociale"},
  "Bechukotai":{"livre":"Vayikra (Lévitique)","ref":"26:3–27:34","heb":"בְּחֻקֹּתַי","themes":"Bénédictions et malédictions, vœux"},
  "Behar-Bechukotai":{"livre":"Vayikra (Lévitique)","ref":"25:1–27:34","heb":"בְּהַר–בְּחֻקֹּתַי","themes":"Jubilé, justice sociale, bénédictions divines"},
  "Bamidbar":{"livre":"Bamidbar (Nombres)","ref":"1:1–4:20","heb":"בְּמִדְבַּר","themes":"Recensement, organisation des camps"},
  "Nasso":{"livre":"Bamidbar (Nombres)","ref":"4:21–7:89","heb":"נָשֹׂא","themes":"Birkat Cohanim, Sotah, Nazir"},
  "Beha'alotcha":{"livre":"Bamidbar (Nombres)","ref":"8:1–12:16","heb":"בְּהַעֲלֹתְךָ","themes":"Ménorah, trompettes, Miriam"},
  "Shelach":{"livre":"Bamidbar (Nombres)","ref":"13:1–15:41","heb":"שְׁלַח","themes":"Les 12 explorateurs, faute des espions, tsitsit"},
  "Korach":{"livre":"Bamidbar (Nombres)","ref":"16:1–18:32","heb":"קֹרַח","themes":"Révolte de Korah, bâton d'Aaron"},
  "Chukat":{"livre":"Bamidbar (Nombres)","ref":"19:1–22:1","heb":"חֻקַּת","themes":"Vache rousse, Mériva, serpent d'airain"},
  "Balak":{"livre":"Bamidbar (Nombres)","ref":"22:2–25:9","heb":"בָּלָק","themes":"Bilaam et l'ânesse, bénédictions d'Israël"},
  "Chukat-Balak":{"livre":"Bamidbar (Nombres)","ref":"19:1–25:9","heb":"חֻקַּת–בָּלָק","themes":"Vache rousse, Bilaam et ses bénédictions"},
  "Pinchas":{"livre":"Bamidbar (Nombres)","ref":"25:10–30:1","heb":"פִּינְחָס","themes":"Zèle de Pin'has, filles de Tsélofhad, fêtes"},
  "Matot":{"livre":"Bamidbar (Nombres)","ref":"30:2–32:42","heb":"מַּטּוֹת","themes":"Vœux, Midian, tribus transjordaniennes"},
  "Masei":{"livre":"Bamidbar (Nombres)","ref":"33:1–36:13","heb":"מַסְעֵי","themes":"42 étapes du désert, villes de refuge"},
  "Matot-Masei":{"livre":"Bamidbar (Nombres)","ref":"30:2–36:13","heb":"מַּטּוֹת–מַסְעֵי","themes":"Vœux, Midian, les 42 étapes vers la Terre promise"},
  "Devarim":{"livre":"Dévarim (Deutéronome)","ref":"1:1–3:22","heb":"דְּבָרִים","themes":"Discours de Moïse, rappel historique"},
  "Vaetchanan":{"livre":"Dévarim (Deutéronome)","ref":"3:23–7:11","heb":"וָאֶתְחַנַּן","themes":"Prière de Moïse, Chéma Israël, Dix Commandements"},
  "Eikev":{"livre":"Dévarim (Deutéronome)","ref":"7:12–11:25","heb":"עֵקֶב","themes":"Fidélité à la Torah, bénédictions de la Terre"},
  "Re'eh":{"livre":"Dévarim (Deutéronome)","ref":"11:26–16:17","heb":"רְאֵה","themes":"Bénédiction et malédiction, lieu choisi, fêtes"},
  "Shoftim":{"livre":"Dévarim (Deutéronome)","ref":"16:18–21:9","heb":"שֹׁפְטִים","themes":"Juges, roi, prophète, justice"},
  "Ki Teitzei":{"livre":"Dévarim (Deutéronome)","ref":"21:10–25:19","heb":"כִּי־תֵצֵא","themes":"74 mitsvot, éthique sociale, souvenir d'Amalek"},
  "Ki Tavo":{"livre":"Dévarim (Deutéronome)","ref":"26:1–29:8","heb":"כִּי־תָבוֹא","themes":"Bikkourim, confession des dîmes, bénédictions"},
  "Nitzavim":{"livre":"Dévarim (Deutéronome)","ref":"29:9–30:20","heb":"נִצָּבִים","themes":"Alliance éternelle, techouva, choisis la vie"},
  "Vayelech":{"livre":"Dévarim (Deutéronome)","ref":"31:1–31:30","heb":"וַיֵּלֶךְ","themes":"Moïse passe le flambeau, Hakhel"},
  "Nitzavim-Vayelech":{"livre":"Dévarim (Deutéronome)","ref":"29:9–31:30","heb":"נִצָּבִים–וַיֵּלֶךְ","themes":"Alliance, techouva, choisis la vie, transmission"},
  "Ha'azinu":{"livre":"Dévarim (Deutéronome)","ref":"32:1–32:52","heb":"הַאֲזִינוּ","themes":"Le grand cantique de Moïse, fidélité divine"},
  "Vezot Haberachah":{"livre":"Dévarim (Deutéronome)","ref":"33:1–34:12","heb":"וְזֹאת הַבְּרָכָה","themes":"Bénédictions des tribus, mort de Moïse"},
};

// ─── Normalize Hebcal name ────────────────────────────────────────────────────
function normalizeHebcal(raw) {
  const s = raw.replace(/^Parashat\s+/i,"").replace(/^Parshat\s+/i,"").trim();
  const MAP = {
    "Vayakhel-Pekudei":"Vayakhel-Pekudei","Vayak'hel-P'kudei":"Vayakhel-Pekudei",
    "Tazria-Metzora":"Tazria-Metzora","Tazria-M'tzora":"Tazria-Metzora",
    "Achrei Mot-Kedoshim":"Achrei Mot-Kedoshim","Acharei Mot-Kedoshim":"Achrei Mot-Kedoshim","Acharei Mot-K'doshim":"Achrei Mot-Kedoshim",
    "Behar-Bechukotai":"Behar-Bechukotai","Behar-B'chukotai":"Behar-Bechukotai",
    "Chukat-Balak":"Chukat-Balak","Matot-Masei":"Matot-Masei","Matot-Mas'ei":"Matot-Masei",
    "Nitzavim-Vayelech":"Nitzavim-Vayelech","Nitzavim-Vayeilech":"Nitzavim-Vayelech",
    "Lech-Lecha":"Lech-Lecha","Lekh-Lekha":"Lech-Lecha",
    "Chayei Sara":"Chayei Sara","Chaye Sarah":"Chayei Sara","Hayei Sarah":"Chayei Sara",
    "Vayetzei":"Vayetzei","Vayetze":"Vayetzei","Vayishlach":"Vayishlach","Vayeshev":"Vayeshev",
    "Miketz":"Miketz","Vayigash":"Vayigash","Vayechi":"Vayechi","Vayhi":"Vayechi",
    "Shemot":"Shemot","Sh'mot":"Shemot","Vaera":"Vaera","Va'era":"Vaera",
    "Beshalach":"Beshalach","B'shalach":"Beshalach","Yitro":"Yitro","Mishpatim":"Mishpatim",
    "Terumah":"Terumah","T'rumah":"Terumah","Tetzaveh":"Tetzaveh","T'tzaveh":"Tetzaveh",
    "Ki Tisa":"Ki Tisa","Ki Tissa":"Ki Tisa",
    "Vayakhel":"Vayakhel","Vayak'hel":"Vayakhel","Pekudei":"Pekudei","P'kudei":"Pekudei",
    "Vayikra":"Vayikra","Tzav":"Tzav","Shemini":"Shemini","Sh'mini":"Shemini","Tazria":"Tazria",
    "Metzora":"Metzora","M'tzora":"Metzora","Achrei Mot":"Achrei Mot","Acharei Mot":"Achrei Mot",
    "Kedoshim":"Kedoshim","K'doshim":"Kedoshim","Emor":"Emor","Behar":"Behar",
    "Bechukotai":"Bechukotai","B'chukotai":"Bechukotai",
    "Bamidbar":"Bamidbar","B'midbar":"Bamidbar","Nasso":"Nasso","Naso":"Nasso",
    "Beha'alotcha":"Beha'alotcha","B'ha'alot'cha":"Beha'alotcha","Behaalotecha":"Beha'alotcha",
    "Shelach":"Shelach","Sh'lach":"Shelach","Korach":"Korach","Chukat":"Chukat",
    "Balak":"Balak","Pinchas":"Pinchas","Matot":"Matot","Masei":"Masei","Mas'ei":"Masei",
    "Devarim":"Devarim","D'varim":"Devarim","Vaetchanan":"Vaetchanan","Va'etchanan":"Vaetchanan",
    "Eikev":"Eikev","Ekev":"Eikev","Re'eh":"Re'eh","R'eih":"Re'eh","Shoftim":"Shoftim",
    "Ki Teitzei":"Ki Teitzei","Ki Tetze":"Ki Teitzei","Ki Tetzei":"Ki Teitzei",
    "Ki Tavo":"Ki Tavo","Nitzavim":"Nitzavim","Vayelech":"Vayelech","Vayeilech":"Vayelech",
    "Ha'azinu":"Ha'azinu","Haazinu":"Ha'azinu",
    "Vezot Haberachah":"Vezot Haberachah","V'Zot HaBerachah":"Vezot Haberachah","Zot HaBrachah":"Vezot Haberachah",
  };
  return MAP[s] || s;
}

function enrichParasha(item) {
  const nom = normalizeHebcal(item.title);
  const data = PARASHOT[nom] || { livre:"", ref:"", heb:"", themes:nom };
  const isDouble = !!(nom.includes("-") && data.heb?.includes("–"));
  return { ...data, nom, date:item.date, hdate:item.hdate||"", isDouble };
}

async function fetchParashotForYear(yr) {
  const res = await fetch(`https://www.hebcal.com/hebcal?v=1&cfg=json&year=${yr}&s=on&i=off&maj=off&min=off&mod=off&mf=off&c=off&ss=off&myomi=off&lg=fr`);
  if (!res.ok) throw new Error(`Hebcal ${res.status}`);
  const d = await res.json();
  return (d.items||[]).filter(it=>it.category==="parashat").map(enrichParasha);
}

const MONTHS_FR = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const MONTHS_SHORT = ["jan.","fév.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
function fmtLong(s)  { const d=new Date(s+"T12:00:00"); return `${d.getDate()} ${MONTHS_FR[d.getMonth()]} ${d.getFullYear()}`; }
function fmtShort(s) { const d=new Date(s+"T12:00:00"); return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`; }

// ─── Verse display components ─────────────────────────────────────────────────

function ShalsheletBadge() {
  return (
    <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#FFF8E7", border:"1px solid #C9A84C", borderRadius:20, padding:"3px 10px", fontSize:11, color:"#8B5E0A", fontWeight:600, marginBottom:10 }}>
      <span style={{ fontSize:14 }}>֓</span> Shalshelet — שַׁלְשֶׁלֶת
    </div>
  );
}

function ShirahLayout({ verse }) {
  const { shirahLines } = verse;
  return (
    <div style={{ background:"linear-gradient(135deg,#0f2442,#1a3a5c)", borderRadius:12, padding:"16px 14px", marginBottom:0 }}>
      <div style={{ fontSize:11, fontWeight:700, color:"#C9A84C", letterSpacing:1.5, textTransform:"uppercase", marginBottom:12, fontFamily:"'Source Sans 3',sans-serif" }}>
        ✦ שִׁירַת הַיָּם — Az Yashir
      </div>
      {/* Opening verse */}
      <div style={{ fontFamily:"'Frank Ruhl Libre',serif", fontSize:18, color:"#EDE0C4", direction:"rtl", textAlign:"center", lineHeight:2, marginBottom:14, fontWeight:400 }}>
        {verse.text}
      </div>
      {/* Brickwork layout */}
      <div style={{ borderTop:"1px solid rgba(201,168,76,.3)", paddingTop:12 }}>
        {(shirahLines || []).map((row, ri) => (
          <div key={ri} style={{ display:"flex", justifyContent:"center", gap:0, direction:"rtl", marginBottom:4 }}>
            {row.filter(Boolean).map((brick, bi) => (
              <div key={bi} style={{
                fontFamily:"'Frank Ruhl Libre',serif", fontSize:13.5, color:"#C9A84C",
                padding:"3px 10px", margin:"1px 4px",
                background:"rgba(201,168,76,.08)", borderRadius:4,
                direction:"rtl", textAlign:"center", lineHeight:1.8,
              }}>{brick}</div>
            ))}
          </div>
        ))}
      </div>
      {verse.noteText && (
        <div style={{ marginTop:12, fontSize:11.5, color:"#8a9bb5", lineHeight:1.6, fontStyle:"italic", borderTop:"1px solid rgba(201,168,76,.2)", paddingTop:10 }}>{verse.noteText}</div>
      )}
    </div>
  );
}

function VerseCard({ parasha, t }) {
  const v = VERSES[parasha.nom];
  if (!v) return null;
  const isShalshelet = v.note === "shalshelet";
  const isShirah = v.note === "shirah";

  if (isShirah) return (
    <div style={{ margin:"14px 14px 0" }}>
      <ShirahLayout verse={v} />
    </div>
  );

  return (
    <div style={{ margin:"14px 14px 0", background:"#fff", borderRadius:12, border:"1px solid #E8E0D0", overflow:"hidden" }}>
      <div style={{ padding:"12px 16px 14px" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#8B5E0A", letterSpacing:1.5, textTransform:"uppercase", marginBottom:8, fontFamily:"'Source Sans 3',sans-serif" }}>
          {t.keyVerse} · {v.ref}
        </div>
        {isShalshelet && <ShalsheletBadge />}
        <div style={{ fontFamily:"'Frank Ruhl Libre','David','Times New Roman',serif", fontSize:22, color:"#0f2442", direction:"rtl", textAlign:"right", lineHeight:2.1, whiteSpace:"pre-line", letterSpacing:.3 }}>
          {v.text}
        </div>
        {(v.noteText || isShalshelet) && (
          <div style={{ marginTop:10, fontSize:12, color:"#8B6914", lineHeight:1.65, fontStyle:"italic", borderTop:"1px solid #F0EAE0", paddingTop:10 }}>
            {v.noteText || ""}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function AutoDvar() {
  const [splashDone, setSplashDone] = useState(false);
  const [lang, setLang]   = useState("fr");
  const [tab, setTab]     = useState("home");
  const [year, setYear]   = useState(new Date().getFullYear());
  const [scheduleByYear, setScheduleByYear] = useState({});
  const [loading, setLoading]   = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const [dvars, setDvars]       = useState({});
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState(null);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const t = T[lang] || T.fr;
  const today = new Date().toISOString().split("T")[0];
  const curYear = new Date().getFullYear();

  const loadYear = useCallback(async (yr) => {
    if (scheduleByYear[yr]) return;
    setLoading(true); setLoadError(null);
    try {
      const list = await fetchParashotForYear(yr);
      setScheduleByYear(prev => ({ ...prev, [yr]: list }));
    } catch(e) { setLoadError(e.message); }
    finally { setLoading(false); }
  }, [scheduleByYear]);

  useEffect(() => { loadYear(curYear); }, []);

  useEffect(() => {
    if (!selectedKey && scheduleByYear[curYear]) {
      const list = scheduleByYear[curYear];
      const nxt = list.find(p => p.date >= today);
      const pick = nxt || list[list.length-1];
      if (pick) setSelectedKey(`${pick.nom}|${pick.date}`);
    }
  }, [scheduleByYear[curYear]]);

  useEffect(() => { loadYear(year); }, [year]);

  const schedule = scheduleByYear[year] || [];

  const selected = (() => {
    if (!selectedKey) return null;
    const [nom, date] = selectedKey.split("|");
    for (const list of Object.values(scheduleByYear)) {
      const f = list.find(p => p.nom===nom && p.date===date);
      if (f) return f;
    }
    return null;
  })();

  const dvarKey = selectedKey ? `${selectedKey}|${lang}` : "";

  const generateDvar = useCallback(async () => {
    if (!selected) return;
    if (dvars[dvarKey]) { setTab("dvar"); return; }
    setGenerating(true); setGenError(null); setTab("dvar");
    try {
      const res = await fetch("/api/dvar", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ prompt: buildPrompt(selected, lang) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur serveur");
      const text = (data.content||[]).map(c=>c.text||"").join("") || "Réponse vide.";
      setDvars(prev => ({ ...prev, [dvarKey]: text }));
    } catch(e) { setGenError(e.message); }
    finally { setGenerating(false); }
  }, [selected, dvars, dvarKey, lang]);

  const regenDvar = () => {
    setDvars(prev => { const n={...prev}; delete n[dvarKey]; return n; });
    setGenError(null);
    setTimeout(generateDvar, 50);
  };

  // Render dvar text with bold section headers
  function renderDvar(text) {
    const isRTL = lang === "he";
    return text.split(/(\*\*[^*]+\*\*)/).map((seg, i) => {
      if (!seg.startsWith("**")) return (
        <span key={i} style={{ fontFamily: isRTL ? "'Frank Ruhl Libre',serif" : "'Cormorant Garamond',serif", fontSize: isRTL ? 17 : 17.5, lineHeight:1.85, color:"#1E1208", direction: isRTL ? "rtl" : "ltr" }}>{seg}</span>
      );
      const inner = seg.slice(2,-2);
      const isTitle = selected && (inner === selected.nom || inner.startsWith(selected.nom));
      const isFinal = /chabbat|shabbat|שבת/i.test(inner);
      if (isTitle) return <div key={i} style={{ fontFamily: isRTL?"'Frank Ruhl Libre',serif":"'Cormorant Garamond',serif", fontSize:24, fontWeight:700, color:"#0f2442", marginBottom:16, direction: isRTL?"rtl":"ltr" }}>{inner}</div>;
      if (isFinal) return <div key={i} style={{ fontFamily: isRTL?"'Frank Ruhl Libre',serif":"'Cormorant Garamond',serif", fontSize:22, fontWeight:700, color:"#8B5E0A", textAlign:"center", marginTop:28, paddingTop:18, borderTop:"1px solid #E8DDD0" }}>{inner}</div>;
      return <div key={i} style={{ fontSize:11, fontWeight:700, color:"#8B5E0A", letterSpacing:1.3, textTransform: lang!=="he"?"uppercase":"none", marginTop:20, marginBottom:5, fontFamily:"'Source Sans 3',sans-serif", direction: isRTL?"rtl":"ltr" }}>{inner}</div>;
    });
  }

  const tag = (bg,c) => ({ display:"inline-block", fontSize:11, padding:"3px 10px", borderRadius:20, background:bg, color:c, fontWeight:600, marginRight:4, marginTop:4 });
  const calRow = (a) => ({ display:"flex", alignItems:"center", gap:10, padding:"11px 14px", marginBottom:5, background:a?"#F0EAE0":"#fff", border:a?"1.5px solid #C9A84C":"1px solid #E8E0D0", borderRadius:10, cursor:"pointer" });
  const spinner = { width:16, height:16, border:"2px solid rgba(255,255,255,.3)", borderTop:"2px solid #EDE0C4", borderRadius:"50%", animation:"spin .7s linear infinite", flexShrink:0 };
  const genBtn = (dis) => ({ width:"100%", marginTop:14, padding:"14px", border:"none", borderRadius:10, background:dis?"#9a9aaa":"linear-gradient(135deg,#0f2442,#1a3a5c)", color:"#EDE0C4", fontSize:15, fontWeight:600, cursor:dis?"not-allowed":"pointer", fontFamily:"'Source Sans 3',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", gap:8 });

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Source+Sans+3:wght@300;400;500;600;700&family=Frank+Ruhl+Libre:wght@300;400;500;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    body{background:#F7F3EC;font-family:'Source Sans 3',sans-serif;}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    .fade{animation:fadeUp .3s ease both}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-track{background:#F5F0E8}
    ::-webkit-scrollbar-thumb{background:#C9A84C;border-radius:4px}
  `;

  const isRTL = lang === "he";

  return (
    <>
      <style>{css}</style>

      {/* ── SPLASH ── */}
      {!splashDone && <SeyioSplash onComplete={() => setSplashDone(true)} duration={3000} />}

      <div style={{ maxWidth:480, margin:"0 auto", minHeight:"100vh", background:"#F7F3EC", color:"#1E1208", opacity:splashDone?1:0, transition:"opacity .4s ease .1s" }}>

        {/* ── HEADER ── */}
        <div style={{ background:"linear-gradient(160deg,#0a1628 0%,#0f2442 55%,#1a3a5c 100%)", padding:"22px 20px 18px", textAlign:"center", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", inset:0, opacity:.05, backgroundImage:"repeating-linear-gradient(60deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 50%)", backgroundSize:"20px 20px", pointerEvents:"none" }} />
          {/* בי"ה — marqueur traditionnel juif */}
          <div style={{ position:"absolute", top:12, left:16, zIndex:5, fontFamily:"'Frank Ruhl Libre','David','Times New Roman',serif", fontSize:20, color:"rgba(201,168,76,0.65)", direction:"rtl", userSelect:"none", letterSpacing:1, fontWeight:400 }}>בי"ה</div>

          {/* Language selector */}
          <div style={{ position:"absolute", top:14, right:16, zIndex:20 }}>
            <button onClick={() => setShowLangMenu(m => !m)}
              style={{ background:"rgba(255,255,255,.1)", border:"1px solid rgba(201,168,76,.3)", borderRadius:8, padding:"5px 10px", cursor:"pointer", fontSize:13, color:"#C9A84C", fontWeight:700, fontFamily:"'Source Sans 3',sans-serif", display:"flex", alignItems:"center", gap:4 }}>
              {LANGUAGES.find(l=>l.code===lang)?.flag} {LANGUAGES.find(l=>l.code===lang)?.label}
            </button>
            {showLangMenu && (
              <div style={{ position:"absolute", right:0, top:"calc(100% + 6px)", background:"#fff", border:"1px solid #E8E0D0", borderRadius:10, overflow:"hidden", boxShadow:"0 4px 16px rgba(0,0,0,.15)", zIndex:30 }}>
                {LANGUAGES.map(l => (
                  <button key={l.code} onClick={() => { setLang(l.code); setShowLangMenu(false); }}
                    style={{ display:"block", width:"100%", padding:"10px 18px", border:"none", background:lang===l.code?"#F0EAE0":"#fff", color: lang===l.code?"#8B5E0A":"#1E1208", fontWeight: lang===l.code?700:400, fontSize:13, cursor:"pointer", textAlign:"left", fontFamily:"'Source Sans 3',sans-serif", whiteSpace:"nowrap" }}>
                    {l.flag} {l.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div style={{ position:"relative", zIndex:1 }}>
            <div style={{ fontFamily:"'Source Sans 3',sans-serif", fontSize:11, color:"#7a90aa", letterSpacing:3, textTransform:"uppercase", marginBottom:3, fontWeight:300 }}>{t.appSub}</div>
            <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:32, fontWeight:700, color:"#EDE0C4", letterSpacing:.5, lineHeight:1 }}>AutoDvar</h1>
            <div style={{ fontFamily:"'Frank Ruhl Libre',serif", fontSize:18, color:"#C9A84C", marginTop:3, letterSpacing:1, direction:"rtl" }}>דְּבַר תּוֹרָה</div>
          </div>
        </div>

        {/* ── NAV ── */}
        <div style={{ display:"flex", background:"#fff", borderBottom:"1px solid #E8E0D0", position:"sticky", top:0, zIndex:10, boxShadow:"0 1px 4px rgba(0,0,0,.06)" }}>
          {[["home",t.thisShabbat],["calendar",t.calendar],["dvar",t.dvarTorah]].map(([id,label]) => (
            <button key={id}
              style={{ flex:1, padding:"12px 0", border:"none", background:tab===id?"#FAF6EF":"#fff", color:tab===id?"#8B5E0A":"#7a6a5a", fontWeight:tab===id?700:400, fontSize:12, cursor:"pointer", borderBottom:tab===id?"2.5px solid #C9A84C":"2.5px solid transparent", transition:"all .2s", fontFamily:"'Source Sans 3',sans-serif" }}
              onClick={() => { if(id==="dvar" && !dvars[dvarKey] && !generating) return; setTab(id); }}>
              {label}
            </button>
          ))}
        </div>

        {/* ── HOME ── */}
        {tab === "home" && (
          <div className="fade">
            {loading && !selected && (
              <div style={{ textAlign:"center", padding:"60px 20px" }}>
                <div style={{ width:26, height:26, border:"2px solid #E8DDD0", borderTop:"2px solid #C9A84C", borderRadius:"50%", margin:"0 auto 14px", animation:"spin .8s linear infinite" }} />
                <div style={{ fontSize:13, color:"#8a7a6a" }}>{t.loading}</div>
              </div>
            )}
            {loadError && <div style={{ padding:16, color:"#B91C1C", fontSize:13, background:"#FEF0F0", margin:"14px 14px 0", borderRadius:10 }}>⚠️ {loadError}</div>}

            {selected && (
              <>
                {/* Main card */}
                <div style={{ margin:"14px 14px 0", background:"#fff", borderRadius:14, border:"1px solid #E8E0D0", overflow:"hidden", boxShadow:"0 3px 16px rgba(10,22,40,.07)" }}>
                  <div style={{ height:4, background:"linear-gradient(90deg,#C9A84C,#8B5E0A)" }} />
                  <div style={{ padding:"16px 20px 12px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }}>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:11, fontWeight:700, color:"#8B5E0A", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>
                          {selected.isDouble ? t.doubleParasha : t.parasha} · {selected.livre}
                        </div>
                        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:27, fontWeight:700, color:"#0f2442", lineHeight:1.1 }}>{selected.nom}</h2>
                      </div>
                      <div style={{ fontFamily:"'Frank Ruhl Libre',serif", fontSize:22, color:"#C9A84C", direction:"rtl", textAlign:"right", lineHeight:1.2 }}>{selected.heb}</div>
                    </div>
                    <div style={{ display:"flex", flexWrap:"wrap", marginTop:10 }}>
                      <span style={tag("#F0EAE0","#6B5E0A")}>📅 {fmtLong(selected.date)}</span>
                      {selected.hdate && <span style={tag("#EDF3F8","#0f3460")}>{selected.hdate}</span>}
                      <span style={tag("#F5F0E8","#6B5E50")}>📖 {selected.ref}</span>
                    </div>
                  </div>
                  <div style={{ padding:"10px 20px 16px", borderTop:"1px solid #F0EAE0" }}>
                    <p style={{ fontSize:13, color:"#6B5E50", lineHeight:1.65, fontStyle:"italic" }}>{selected.themes}</p>
                    <button style={genBtn(generating)} onClick={generateDvar} disabled={generating}>
                      {generating ? <><div style={spinner}/>{t.generating}</> : dvars[dvarKey] ? t.reread : t.generate}
                    </button>
                  </div>
                </div>

                {/* Key verse */}
                <VerseCard parasha={selected} t={t} />

                {/* Next 3 */}
                {(() => {
                  const all = Object.values(scheduleByYear).flat().sort((a,b)=>a.date.localeCompare(b.date));
                  const ci = all.findIndex(p=>`${p.nom}|${p.date}`===selectedKey);
                  const nexts = all.slice(ci+1, ci+4);
                  return nexts.length > 0 && (
                    <div style={{ padding:"16px 14px 4px" }}>
                      <div style={{ fontSize:11, fontWeight:700, color:"#8a7a6a", letterSpacing:1.5, textTransform:"uppercase", marginBottom:8 }}>{t.nextReadings}</div>
                      {nexts.map((p,i) => (
                        <div key={i} style={calRow(false)} onClick={() => setSelectedKey(`${p.nom}|${p.date}`)}>
                          <div style={{ fontSize:11, color:"#8a7a6a", fontWeight:600, minWidth:60 }}>{fmtShort(p.date)}</div>
                          <div style={{ flex:1, fontFamily:"'Cormorant Garamond',serif", fontSize:16, fontWeight:600, color:"#0f2442" }}>{p.nom}</div>
                          <div style={{ fontSize:13, color:"#C9A84C", fontFamily:"'Frank Ruhl Libre',serif" }}>{p.heb?.split("–")[0]||""}</div>
                          {dvars[`${p.nom}|${p.date}|${lang}`] && <span style={{ fontSize:10, color:"#5A8A3A" }}>✓</span>}
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </>
            )}
            <div style={{ fontSize:11, color:"#a09080", textAlign:"center", padding:"14px 20px 28px", lineHeight:1.6 }}>{t.calNotice}</div>
          </div>
        )}

        {/* ── CALENDAR ── */}
        {tab === "calendar" && (
          <div className="fade">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 16px 8px" }}>
              <button onClick={()=>setYear(y=>y-1)} style={{ border:"1px solid #D5CCBC", background:"#fff", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:13, color:"#6B5E50", fontFamily:"'Source Sans 3',sans-serif" }}>◀ {year-1}</button>
              <span style={{ fontWeight:700, fontSize:17, color:"#0f2442", fontFamily:"'Cormorant Garamond',serif" }}>{year}</span>
              <button onClick={()=>setYear(y=>y+1)} style={{ border:"1px solid #D5CCBC", background:"#fff", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:13, color:"#6B5E50", fontFamily:"'Source Sans 3',sans-serif" }}>{year+1} ▶</button>
            </div>
            {loading && <div style={{ textAlign:"center", padding:"20px", fontSize:13, color:"#8a7a6a" }}>{t.loadingYear} {year}…</div>}
            {loadError && <div style={{ padding:"10px 16px", color:"#B91C1C", fontSize:13, background:"#FEF0F0", margin:"0 14px", borderRadius:10 }}>⚠️ {loadError}</div>}
            <div style={{ padding:"4px 14px 28px" }}>
              {schedule.map(p => {
                const key = `${p.nom}|${p.date}`;
                const isActive = key === selectedKey;
                const isNext = p.date >= today && schedule.find(x=>x.date>=today)===p;
                const hasShalshelet = VERSES[p.nom]?.note === "shalshelet";
                const isShirah = VERSES[p.nom]?.note === "shirah";
                return (
                  <div key={key} style={calRow(isActive)} onClick={() => { setSelectedKey(key); setTab("home"); }}>
                    <div style={{ minWidth:62 }}>
                      <div style={{ fontSize:11, color:isActive?"#8B5E0A":"#8a7a6a", fontWeight:600 }}>{fmtShort(p.date)}</div>
                      {isNext && <div style={{ fontSize:9, color:"#C9A84C", fontWeight:700, letterSpacing:.5 }}>{t.upNext}</div>}
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:16, fontWeight:600, color:"#0f2442", display:"flex", alignItems:"center", gap:5 }}>
                        {p.nom}
                        {p.isDouble && <span style={{ fontSize:9, background:"#F0EAE0", color:"#8B5E0A", padding:"1px 5px", borderRadius:8, fontFamily:"'Source Sans 3',sans-serif", fontWeight:700 }}>×2</span>}
                        {hasShalshelet && <span title="Shalshelet" style={{ fontSize:12, color:"#C9A84C" }}>֓</span>}
                        {isShirah && <span title="Shirat HaYam" style={{ fontSize:11, color:"#0f3460" }}>🌊</span>}
                      </div>
                      <div style={{ fontSize:10, color:"#8a7a6a", marginTop:1 }}>{p.hdate}</div>
                    </div>
                    <div style={{ fontSize:13, color:"#C9A84C", fontFamily:"'Frank Ruhl Libre',serif" }}>{p.heb?.split("–")[0]||""}</div>
                    {dvars[`${key}|${lang}`] && <span style={{ fontSize:10, color:"#5A8A3A", fontWeight:700 }}>✓</span>}
                  </div>
                );
              })}
              {!loading && schedule.length===0 && <div style={{ textAlign:"center", padding:"30px", color:"#8a7a6a", fontSize:13 }}>{t.noData} {year}</div>}
            </div>
          </div>
        )}

        {/* ── DVAR ── */}
        {tab === "dvar" && selected && (
          <div className="fade" style={{ padding:"20px 16px 32px" }}>
            {generating ? (
              <div style={{ textAlign:"center", padding:"60px 20px" }}>
                <div style={{ width:32, height:32, border:"3px solid #E8DDD0", borderTop:"3px solid #C9A84C", borderRadius:"50%", margin:"0 auto 16px", animation:"spin .85s linear infinite" }} />
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, color:"#8a7a6a", fontStyle:"italic" }}>{t.ravWriting}</div>
              </div>
            ) : genError ? (
              <div style={{ background:"#FEF0F0", border:"1px solid #FCA5A5", borderRadius:10, padding:"16px" }}>
                <div style={{ fontSize:14, color:"#B91C1C", marginBottom:10 }}>⚠️ {genError}</div>
                <button onClick={generateDvar} style={{ padding:"9px 18px", borderRadius:8, border:"none", background:"#0f2442", color:"#EDE0C4", fontSize:13, cursor:"pointer" }}>{t.retry}</button>
              </div>
            ) : dvars[dvarKey] ? (
              <>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:20 }}>
                  <span style={tag("#F0EAE0","#8B5E0A")}>📅 {fmtLong(selected.date)}</span>
                  {selected.hdate && <span style={tag("#EDF3F8","#0f3460")}>{selected.hdate}</span>}
                  {LANGUAGES.find(l=>l.code===lang) && <span style={tag("#F5F0E8","#6B5E50")}>{LANGUAGES.find(l=>l.code===lang).flag} {LANGUAGES.find(l=>l.code===lang).name}</span>}
                </div>
                <div style={{ direction: isRTL ? "rtl" : "ltr" }}>{renderDvar(dvars[dvarKey])}</div>
                <div style={{ marginTop:24, padding:"12px 14px", background:"#F0EAE0", borderRadius:10, fontSize:11.5, color:"#8B6914", lineHeight:1.7 }}>{t.disclaimer}</div>
                <button onClick={regenDvar} style={{ width:"100%", marginTop:12, padding:"12px", border:"1px solid #D5CCBC", borderRadius:10, background:"#fff", color:"#6B5E50", fontSize:14, cursor:"pointer", fontFamily:"'Source Sans 3',sans-serif" }}>{t.newVersion}</button>
              <ShareCard parasha={selected} date={fmtLong(selected.date)} hdate={selected.hdate} dvarText={dvars[dvarKey]} lang={lang} t={t} />
              </>
            ) : (
              <div style={{ textAlign:"center", padding:"50px 20px" }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, color:"#8a7a6a", marginBottom:20, fontStyle:"italic" }}>{t.generateFor} {selected.nom}</div>
                <button style={genBtn(false)} onClick={generateDvar}>{t.generate}</button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
