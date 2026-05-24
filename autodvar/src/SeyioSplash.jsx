import { useState, useEffect, useMemo } from "react";

const SIGMA_COLOR = "#6C6FFF";
const TEXT_COLOR = "#F0F0FF";
const BG_COLOR = "#0A0B14";

const LETTERS = [
  { char: "S", x: 0, row: 0, color: TEXT_COLOR, weight: 700, size: 1 },
  { char: "Σ", x: 1, row: 0, color: SIGMA_COLOR, weight: 700, size: 1 },
  { char: "Y", x: 2, row: 0, color: TEXT_COLOR, weight: 700, size: 1 },
  { char: "I", x: 3, row: 0, color: TEXT_COLOR, weight: 700, size: 1 },
  { char: "O", x: 4, row: 0, color: TEXT_COLOR, weight: 700, size: 1 },
  { char: "L", x: 1, row: 1, color: "#A0A0B8", weight: 400, size: 0.55 },
  { char: "A", x: 2, row: 1, color: "#A0A0B8", weight: 400, size: 0.55 },
  { char: "B", x: 3, row: 1, color: "#A0A0B8", weight: 400, size: 0.55 },
];

export default function SeyioSplash({ onComplete, duration = 3000 }) {
  const [phase, setPhase] = useState("scatter");

  const scatterPositions = useMemo(() =>
    LETTERS.map(() => ({
      x: (Math.random() - 0.5) * 600,
      y: (Math.random() - 0.5) * 400,
      rot: (Math.random() - 0.5) * 120,
      scale: 0.3 + Math.random() * 0.5,
    })), []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("converge"), 100);
    const t2 = setTimeout(() => setPhase("shimmer"), 1800);
    const t3 = setTimeout(() => { setPhase("done"); if (onComplete) onComplete(); }, duration);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [duration, onComplete]);

  const baseSize = 52;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 99999,
      background: BG_COLOR,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      overflow: "hidden",
      opacity: phase === "done" ? 0 : 1,
      transition: "opacity 0.4s ease",
      pointerEvents: phase === "done" ? "none" : "all",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
        @keyframes seyioShimmer { 0% { background-position:-200% center } 100% { background-position:200% center } }
        @keyframes seyioPulse { 0% { transform:scale(1) } 50% { transform:scale(1.02) } 100% { transform:scale(1) } }
      `}</style>

      <div style={{
        position: "absolute", width: 400, height: 400, borderRadius: "50%",
        background: `radial-gradient(circle, ${SIGMA_COLOR}15 0%, transparent 70%)`,
        opacity: phase === "converge" || phase === "shimmer" ? 1 : 0,
        transition: "opacity 1.5s ease", pointerEvents: "none",
      }} />

      <div style={{ position: "relative", width: 340, height: 120, animation: phase === "shimmer" ? "seyioPulse 0.8s ease" : "none" }}>
        {LETTERS.map((letter, idx) => {
          const scatter = scatterPositions[idx];
          const isConverged = phase === "converge" || phase === "shimmer" || phase === "done";
          const letterSize = baseSize * letter.size;
          const finalX = (letter.x - 2) * (letterSize * 0.85);
          const finalY = letter.row === 0 ? -20 : 30;
          const cx = 170, cy = 50;
          return (
            <div key={idx} style={{
              position: "absolute", left: cx, top: cy,
              transform: isConverged
                ? `translate(${finalX - letterSize * 0.3}px, ${finalY}px) rotate(0deg) scale(1)`
                : `translate(${scatter.x}px, ${scatter.y}px) rotate(${scatter.rot}deg) scale(${scatter.scale})`,
              transition: isConverged
                ? `transform 1.4s cubic-bezier(0.16,1,0.3,1) ${idx * 0.06}s, opacity 0.8s ease ${idx * 0.04}s`
                : "none",
              opacity: phase === "scatter" ? 0 : 1,
              fontSize: letterSize, fontWeight: letter.weight,
              color: letter.color, letterSpacing: letter.row === 1 ? 6 : 2,
              userSelect: "none", willChange: "transform, opacity",
              ...(phase === "shimmer" ? {
                background: `linear-gradient(90deg, ${letter.color} 0%, ${letter.color} 35%, #ffffff 50%, ${letter.color} 65%, ${letter.color} 100%)`,
                backgroundSize: "200% 100%",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: `seyioShimmer 1s ease ${idx * 0.05}s forwards`,
              } : {}),
            }}>{letter.char}</div>
          );
        })}
      </div>

      <div style={{
        position: "absolute", bottom: "15%",
        width: phase === "shimmer" ? 120 : 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${SIGMA_COLOR}66, transparent)`,
        transition: "width 1s ease 0.3s",
      }} />

      {/* AutoDvar subtitle */}
      <div style={{
        position: "absolute", bottom: "22%",
        fontSize: 13, letterSpacing: 4, textTransform: "uppercase",
        color: "#4a4a6a", fontWeight: 300,
        opacity: phase === "shimmer" ? 1 : 0,
        transition: "opacity 0.6s ease 0.4s",
        fontFamily: "'Inter', sans-serif",
      }}>AutoDvar</div>
    </div>
  );
}
