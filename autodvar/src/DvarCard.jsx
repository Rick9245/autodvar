import { useEffect, useRef, useState } from "react";

// ─── AutoDvar — Générateur de carte WhatsApp ──────────────────────────────────
// Style : fond noir/or, lions héraldiques SVG, couronne, בי"ה
// Export : Canvas PNG 1080×1080 → Web Share API ou téléchargement

// ── SVG assets inline (no external deps) ──────────────────────────────────────

const CROWN_SVG = `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FFE066"/>
      <stop offset="50%" style="stop-color:#C9A84C"/>
      <stop offset="100%" style="stop-color:#8B6914"/>
    </linearGradient>
    <linearGradient id="cg2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FFD700"/>
      <stop offset="100%" style="stop-color:#B8860B"/>
    </linearGradient>
  </defs>
  <!-- Base -->
  <path d="M20 95 L20 78 Q30 75 40 78 L50 55 L70 75 L100 40 L130 75 L150 55 L160 78 Q170 75 180 78 L180 95 Z" fill="url(#cg)" stroke="#8B6914" stroke-width="1.5"/>
  <!-- Gems band -->
  <rect x="20" y="85" width="160" height="10" rx="3" fill="url(#cg2)" stroke="#8B6914" stroke-width="1"/>
  <!-- Pearls -->
  <circle cx="40" cy="90" r="4" fill="#FFF8DC" stroke="#C9A84C" stroke-width="1"/>
  <circle cx="65" cy="90" r="4" fill="#FFF8DC" stroke="#C9A84C" stroke-width="1"/>
  <circle cx="90" cy="90" r="4" fill="#FFE066" stroke="#C9A84C" stroke-width="1"/>
  <circle cx="115" cy="90" r="4" fill="#FFF8DC" stroke="#C9A84C" stroke-width="1"/>
  <circle cx="140" cy="90" r="4" fill="#FFF8DC" stroke="#C9A84C" stroke-width="1"/>
  <circle cx="160" cy="90" r="4" fill="#FFE066" stroke="#C9A84C" stroke-width="1"/>
  <!-- Center gem -->
  <polygon points="100,45 107,58 100,62 93,58" fill="#FFE066" stroke="#8B6914" stroke-width="1"/>
  <!-- Fleur de lys top -->
  <path d="M100 38 Q95 28 100 22 Q105 28 100 38" fill="url(#cg)" stroke="#8B6914" stroke-width="1"/>
  <circle cx="100" cy="20" r="3" fill="#FFE066" stroke="#8B6914" stroke-width="1"/>
  <!-- Left spike top -->
  <circle cx="50" cy="53" r="2.5" fill="#FFE066" stroke="#8B6914"/>
  <!-- Right spike top -->
  <circle cx="150" cy="53" r="2.5" fill="#FFE066" stroke="#8B6914"/>
</svg>`;

const LION_LEFT_SVG = `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FFD700"/>
      <stop offset="40%" style="stop-color:#C9A84C"/>
      <stop offset="100%" style="stop-color:#8B5E0A"/>
    </linearGradient>
    <radialGradient id="mane" cx="50%" cy="40%" r="50%">
      <stop offset="0%" style="stop-color:#FFE066"/>
      <stop offset="100%" style="stop-color:#8B5E0A"/>
    </radialGradient>
  </defs>
  <!-- Body -->
  <ellipse cx="55" cy="95" rx="38" ry="28" fill="url(#lg)"/>
  <!-- Rear leg -->
  <ellipse cx="25" cy="118" rx="10" ry="14" fill="#C9A84C" transform="rotate(-10 25 118)"/>
  <ellipse cx="22" cy="130" rx="8" ry="6" fill="#B8860B"/>
  <!-- Front leg -->
  <ellipse cx="72" cy="122" rx="9" ry="13" fill="#C9A84C" transform="rotate(5 72 122)"/>
  <ellipse cx="74" cy="133" rx="8" ry="5" fill="#B8860B"/>
  <!-- Second front leg -->
  <ellipse cx="55" cy="124" rx="8" ry="12" fill="#C9A84C"/>
  <ellipse cx="55" cy="134" rx="7" ry="5" fill="#B8860B"/>
  <!-- Tail -->
  <path d="M18 90 Q5 75 8 60 Q11 50 18 55" stroke="#C9A84C" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="18" cy="53" rx="6" ry="8" fill="#8B5E0A"/>
  <!-- Neck -->
  <ellipse cx="75" cy="78" rx="20" ry="22" fill="url(#mane)"/>
  <!-- Head -->
  <ellipse cx="85" cy="58" rx="22" ry="20" fill="#C9A84C"/>
  <!-- Mane detail -->
  <path d="M60 60 Q55 45 62 38 Q68 48 65 60" fill="#8B5E0A" opacity=".7"/>
  <path d="M65 72 Q55 68 52 58 Q60 58 68 65" fill="#8B5E0A" opacity=".7"/>
  <path d="M75 76 Q68 82 62 78 Q65 70 74 70" fill="#8B5E0A" opacity=".6"/>
  <!-- Eye -->
  <ellipse cx="91" cy="54" rx="5" ry="4" fill="#1a0a00"/>
  <ellipse cx="91" cy="54" rx="3" ry="2.5" fill="#FF8C00"/>
  <circle cx="91" cy="54" r="1.5" fill="#0a0500"/>
  <circle cx="92.5" cy="52.5" r=".8" fill="white" opacity=".7"/>
  <!-- Nose -->
  <ellipse cx="102" cy="62" rx="4" ry="3" fill="#8B4513"/>
  <!-- Mouth -->
  <path d="M99 65 Q102 70 105 65" stroke="#6B3410" stroke-width="1.5" fill="none"/>
  <!-- Ear -->
  <polygon points="78,40 72,28 84,32" fill="#C9A84C" stroke="#8B5E0A" stroke-width="1"/>
  <polygon points="79,39 74,30 83,33" fill="#FFD700" opacity=".5"/>
  <!-- Whisker lines -->
  <line x1="103" y1="60" x2="115" y2="57" stroke="#FFE066" stroke-width=".8" opacity=".6"/>
  <line x1="103" y1="63" x2="115" y2="63" stroke="#FFE066" stroke-width=".8" opacity=".6"/>
</svg>`;

const LION_RIGHT_SVG = `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lgr" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FFD700"/>
      <stop offset="40%" style="stop-color:#C9A84C"/>
      <stop offset="100%" style="stop-color:#8B5E0A"/>
    </linearGradient>
    <radialGradient id="maner" cx="50%" cy="40%" r="50%">
      <stop offset="0%" style="stop-color:#FFE066"/>
      <stop offset="100%" style="stop-color:#8B5E0A"/>
    </radialGradient>
  </defs>
  <!-- Mirror of left lion -->
  <ellipse cx="65" cy="95" rx="38" ry="28" fill="url(#lgr)"/>
  <ellipse cx="95" cy="118" rx="10" ry="14" fill="#C9A84C" transform="rotate(10 95 118)"/>
  <ellipse cx="98" cy="130" rx="8" ry="6" fill="#B8860B"/>
  <ellipse cx="48" cy="122" rx="9" ry="13" fill="#C9A84C" transform="rotate(-5 48 122)"/>
  <ellipse cx="46" cy="133" rx="8" ry="5" fill="#B8860B"/>
  <ellipse cx="65" cy="124" rx="8" ry="12" fill="#C9A84C"/>
  <ellipse cx="65" cy="134" rx="7" ry="5" fill="#B8860B"/>
  <path d="M102 90 Q115 75 112 60 Q109 50 102 55" stroke="#C9A84C" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="102" cy="53" rx="6" ry="8" fill="#8B5E0A"/>
  <ellipse cx="45" cy="78" rx="20" ry="22" fill="url(#maner)"/>
  <ellipse cx="35" cy="58" rx="22" ry="20" fill="#C9A84C"/>
  <path d="M60 60 Q65 45 58 38 Q52 48 55 60" fill="#8B5E0A" opacity=".7"/>
  <path d="M55 72 Q65 68 68 58 Q60 58 52 65" fill="#8B5E0A" opacity=".7"/>
  <path d="M45 76 Q52 82 58 78 Q55 70 46 70" fill="#8B5E0A" opacity=".6"/>
  <ellipse cx="29" cy="54" rx="5" ry="4" fill="#1a0a00"/>
  <ellipse cx="29" cy="54" rx="3" ry="2.5" fill="#FF8C00"/>
  <circle cx="29" cy="54" r="1.5" fill="#0a0500"/>
  <circle cx="30.5" cy="52.5" r=".8" fill="white" opacity=".7"/>
  <ellipse cx="18" cy="62" rx="4" ry="3" fill="#8B4513"/>
  <path d="M21 65 Q18 70 15 65" stroke="#6B3410" stroke-width="1.5" fill="none"/>
  <polygon points="42,40 48,28 36,32" fill="#C9A84C" stroke="#8B5E0A" stroke-width="1"/>
  <polygon points="41,39 46,30 37,33" fill="#FFD700" opacity=".5"/>
  <line x1="17" y1="60" x2="5" y2="57" stroke="#FFE066" stroke-width=".8" opacity=".6"/>
  <line x1="17" y1="63" x2="5" y2="63" stroke="#FFE066" stroke-width=".8" opacity=".6"/>
</svg>`;

// ── Canvas renderer ────────────────────────────────────────────────────────────
async function svgToBitmap(svgStr, w, h) {
  return new Promise((resolve) => {
    const blob = new Blob([svgStr], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  const lines = [];
  for (const word of words) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else { line = test; }
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  return lines.length;
}

export async function generateDvarCard({ parasha, date, hdate, dvarText, lang = "fr" }) {
  const SIZE = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE; canvas.height = SIZE;
  const ctx = canvas.getContext("2d");

  // ── Background gradient ──
  const bg = ctx.createRadialGradient(SIZE/2, SIZE/2, 0, SIZE/2, SIZE/2, SIZE*0.8);
  bg.addColorStop(0,   "#1a1200");
  bg.addColorStop(0.5, "#0d0d00");
  bg.addColorStop(1,   "#000000");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // ── Gold border ──
  const bw = 18;
  const grad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  grad.addColorStop(0,   "#FFD700");
  grad.addColorStop(0.3, "#C9A84C");
  grad.addColorStop(0.7, "#FFE066");
  grad.addColorStop(1,   "#8B6914");
  ctx.strokeStyle = grad;
  ctx.lineWidth = bw;
  ctx.strokeRect(bw/2, bw/2, SIZE-bw, SIZE-bw);

  // Inner thin border
  ctx.strokeStyle = "rgba(201,168,76,0.3)";
  ctx.lineWidth = 1;
  ctx.strokeRect(bw+12, bw+12, SIZE-2*(bw+12), SIZE-2*(bw+12));

  // ── Corner ornaments ──
  const corners = [[38,38],[SIZE-38,38],[38,SIZE-38],[SIZE-38,SIZE-38]];
  corners.forEach(([cx,cy]) => {
    ctx.fillStyle = "#C9A84C";
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = "#FFD700"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI*2); ctx.stroke();
  });

  // ── Star ornaments ──
  function drawStar(x, y, r, color, alpha=1) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    ctx.beginPath();
    for (let i=0;i<6;i++) {
      const a = (i*60-90)*Math.PI/180;
      const ra = i%2===0?r:r*0.45;
      i===0 ? ctx.moveTo(x+ra*Math.cos(a), y+ra*Math.sin(a))
            : ctx.lineTo(x+ra*Math.cos(a), y+ra*Math.sin(a));
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  drawStar(90, 200, 10, "#C9A84C", 0.4);
  drawStar(SIZE-90, 200, 8, "#C9A84C", 0.4);
  drawStar(150, SIZE-150, 7, "#C9A84C", 0.3);
  drawStar(SIZE-150, SIZE-150, 7, "#C9A84C", 0.3);

  // ── בי"ה top right ──
  ctx.font = "bold 42px 'Frank Ruhl Libre', 'David', serif";
  ctx.fillStyle = "rgba(201,168,76,0.75)";
  ctx.textAlign = "right";
  ctx.direction = "rtl";
  ctx.fillText('בי"ה', SIZE-55, 95);
  ctx.direction = "ltr";

  // ── Divider lines ──
  function goldLine(y, w=700, alpha=0.5) {
    const x0 = (SIZE-w)/2;
    const lg = ctx.createLinearGradient(x0, y, x0+w, y);
    lg.addColorStop(0, "transparent");
    lg.addColorStop(0.3, `rgba(201,168,76,${alpha})`);
    lg.addColorStop(0.7, `rgba(201,168,76,${alpha})`);
    lg.addColorStop(1, "transparent");
    ctx.strokeStyle = lg; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0+w, y); ctx.stroke();
  }

  // ── Load and draw SVG assets ──
  const [crownImg, lionLImg, lionRImg] = await Promise.all([
    svgToBitmap(CROWN_SVG, 200, 120),
    svgToBitmap(LION_LEFT_SVG, 120, 140),
    svgToBitmap(LION_RIGHT_SVG, 120, 140),
  ]);

  const ICON_Y = 110;
  const LION_W = 180, LION_H = 210;
  const CROWN_W = 260, CROWN_H = 156;
  const centerX = SIZE/2;

  if (lionLImg) ctx.drawImage(lionLImg, centerX - CROWN_W/2 - LION_W - 10, ICON_Y, LION_W, LION_H);
  if (crownImg) ctx.drawImage(crownImg, centerX - CROWN_W/2, ICON_Y + 28, CROWN_W, CROWN_H);
  if (lionRImg) ctx.drawImage(lionRImg, centerX + CROWN_W/2 + 10, ICON_Y, LION_W, LION_H);

  goldLine(330, 820, 0.6);

  // ── AutoDvar title ──
  ctx.textAlign = "center";
  ctx.font = "300 28px 'Source Sans 3', Arial, sans-serif";
  ctx.fillStyle = "rgba(201,168,76,0.7)";
  ctx.letterSpacing = "4px";
  ctx.fillText("AutoDvar", SIZE/2, 372);

  // ── Parasha name ──
  ctx.font = "bold 68px 'Cormorant Garamond', 'Times New Roman', serif";
  ctx.fillStyle = "#FFD700";
  ctx.shadowColor = "rgba(201,168,76,0.4)";
  ctx.shadowBlur = 20;
  ctx.fillText(parasha.nom, SIZE/2, 448);
  ctx.shadowBlur = 0;

  // ── Hebrew parasha name ──
  ctx.font = "400 46px 'Frank Ruhl Libre', 'David', 'Times New Roman', serif";
  ctx.fillStyle = "rgba(255,224,102,0.85)";
  ctx.direction = "rtl";
  ctx.fillText(parasha.heb || "", SIZE/2, 505);
  ctx.direction = "ltr";

  goldLine(530, 700, 0.4);

  // ── Dvar Torah text (extract first ~400 chars) ──
  let extract = dvarText || "";
  // Remove markdown bold markers
  extract = extract.replace(/\*\*[^*]+\*\*/g, "").trim();
  // Take first 3 sentences or ~350 chars
  const sentences = extract.split(/(?<=[.!?])\s+/);
  let preview = "";
  for (const s of sentences) {
    if ((preview + s).length < 360) preview += (preview ? " " : "") + s;
    else break;
  }
  if (!preview) preview = extract.slice(0, 350);
  if (extract.length > preview.length) preview += "…";

  const isHeb = lang === "he";
  if (isHeb) {
    ctx.direction = "rtl";
    ctx.textAlign = "center";
  }
  ctx.font = `${isHeb ? "400" : "400"} 28px '${isHeb ? "Frank Ruhl Libre','David" : "Cormorant Garamond','Times New Roman"}', serif`;
  ctx.fillStyle = "#EDE0C4";
  ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 6;

  const textX = SIZE/2;
  const textMaxW = 860;
  const textY = 580;
  const lineH = 46;
  wrapText(ctx, preview, textX, textY, textMaxW, lineH);
  ctx.shadowBlur = 0;
  ctx.direction = "ltr"; ctx.textAlign = "center";

  goldLine(880, 700, 0.4);

  // ── Date ──
  ctx.font = "400 26px 'Source Sans 3', Arial, sans-serif";
  ctx.fillStyle = "rgba(201,168,76,0.7)";
  ctx.fillText(`${date}  ·  ${hdate}`, SIZE/2, 926);

  // ── Bottom: Shabbat Shalom ──
  const shalomText = { fr:"שַׁבָּת שָׁלוֹם", he:"שַׁבָּת שָׁלוֹם", en:"שַׁבָּת שָׁלוֹם", es:"שַׁבָּת שָׁלוֹם" };
  ctx.font = "bold 52px 'Frank Ruhl Libre', 'David', serif";
  const grad2 = ctx.createLinearGradient(SIZE/2-180, 0, SIZE/2+180, 0);
  grad2.addColorStop(0, "#C9A84C");
  grad2.addColorStop(0.5, "#FFE066");
  grad2.addColorStop(1, "#C9A84C");
  ctx.fillStyle = grad2;
  ctx.shadowColor = "rgba(201,168,76,0.5)"; ctx.shadowBlur = 15;
  ctx.fillText(shalomText[lang] || shalomText.fr, SIZE/2, 1005);
  ctx.shadowBlur = 0;

  return canvas;
}

// ── ShareCard component ────────────────────────────────────────────────────────
export default function ShareCard({ parasha, date, hdate, dvarText, lang, t }) {
  const [status, setStatus] = useState("idle"); // idle | generating | done | error
  const previewRef = useRef(null);
  const canvasRef = useRef(null);

  const generate = async () => {
    setStatus("generating");
    try {
      const canvas = await generateDvarCard({ parasha, date, hdate, dvarText, lang });
      canvasRef.current = canvas;
      // Show preview at 320px
      if (previewRef.current) {
        const ctx2 = previewRef.current.getContext("2d");
        previewRef.current.width = 320;
        previewRef.current.height = 320;
        ctx2.drawImage(canvas, 0, 0, 320, 320);
      }
      setStatus("done");
    } catch(e) {
      console.error(e);
      setStatus("error");
    }
  };

  const share = async () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob(async (blob) => {
      const file = new File([blob], `autodvar-${parasha.nom}.png`, { type:"image/png" });
      if (navigator.share && navigator.canShare?.({ files:[file] })) {
        try {
          await navigator.share({ files:[file], title:`Dvar Torah — ${parasha.nom}`, text:`Chabbat Chalom ! 🕯️` });
        } catch(e) { if (e.name !== "AbortError") download(); }
      } else { download(); }
    }, "image/png", 0.95);
  };

  const download = () => {
    if (!canvasRef.current) return;
    const a = document.createElement("a");
    a.download = `autodvar-${parasha.nom}.png`;
    a.href = canvasRef.current.toDataURL("image/png", 0.95);
    a.click();
  };

  return (
    <div style={{ margin:"14px 14px 0", background:"#fff", borderRadius:12, border:"1px solid #E8E0D0", overflow:"hidden" }}>
      <div style={{ padding:"12px 16px 14px" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#8B5E0A", letterSpacing:1.5, textTransform:"uppercase", marginBottom:12, fontFamily:"'Source Sans 3',sans-serif" }}>
          📤 {t?.shareCard || "Partager sur WhatsApp"}
        </div>

        {status === "idle" && (
          <button onClick={generate}
            style={{ width:"100%", padding:"12px", border:"none", borderRadius:10, background:"linear-gradient(135deg,#1a5c1a,#25a025)", color:"#fff", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"'Source Sans 3',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <span style={{ fontSize:18 }}>🖼️</span> {t?.generateCard || "Générer la carte"}
          </button>
        )}

        {status === "generating" && (
          <div style={{ textAlign:"center", padding:"20px" }}>
            <div style={{ width:24, height:24, border:"2px solid #E8DDD0", borderTop:"2px solid #C9A84C", borderRadius:"50%", margin:"0 auto 10px", animation:"spin .8s linear infinite" }} />
            <div style={{ fontSize:13, color:"#8a7a6a" }}>{t?.generatingCard || "Création de la carte…"}</div>
          </div>
        )}

        {status === "done" && (
          <div>
            <canvas ref={previewRef} style={{ width:"100%", borderRadius:8, display:"block", border:"1px solid #E8E0D0" }} />
            <div style={{ display:"flex", gap:8, marginTop:10 }}>
              <button onClick={share}
                style={{ flex:1, padding:"12px", border:"none", borderRadius:10, background:"linear-gradient(135deg,#1a5c1a,#25a025)", color:"#fff", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"'Source Sans 3',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                <span>📤</span> {t?.shareWA || "Partager"}
              </button>
              <button onClick={download}
                style={{ padding:"12px 16px", border:"1px solid #D5CCBC", borderRadius:10, background:"#fff", color:"#6B5E50", fontSize:14, cursor:"pointer", fontFamily:"'Source Sans 3',sans-serif" }}>
                ⬇️
              </button>
              <button onClick={() => setStatus("idle")}
                style={{ padding:"12px 16px", border:"1px solid #D5CCBC", borderRadius:10, background:"#fff", color:"#6B5E50", fontSize:14, cursor:"pointer", fontFamily:"'Source Sans 3',sans-serif" }}>
                🔄
              </button>
            </div>
          </div>
        )}

        {status === "error" && (
          <div style={{ color:"#B91C1C", fontSize:13, textAlign:"center", padding:"12px" }}>
            Erreur. <button onClick={() => setStatus("idle")} style={{ color:"#0f2442", background:"none", border:"none", cursor:"pointer", textDecoration:"underline" }}>Réessayer</button>
          </div>
        )}
      </div>
    </div>
  );
}
