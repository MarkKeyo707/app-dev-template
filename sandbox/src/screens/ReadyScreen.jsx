import { useEffect } from "react";
import { C, FONTS, T } from "../ui/theme";

export default function ReadyScreen({ name, onEnter }) {
  useEffect(() => {
    const t = setTimeout(onEnter, 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: "32px 24px" }}>
      <div style={{
        width: 76, height: 76, borderRadius: "50%",
        background: C.accentDim, border: `2px solid ${C.accent}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 28, boxShadow: `0 0 48px ${C.accentGlow}`,
        animation: "fadeUp 0.5s ease both",
      }}>✓</div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: 6, color: C.text, textAlign: "center", lineHeight: 1.15, animation: "fadeUp 0.5s ease 0.1s both" }}>
        {T.youreAllSet}{name ? `,\n${name.toUpperCase()}` : ""}
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.muted, letterSpacing: 2, textAlign: "center", lineHeight: 1.7, animation: "fadeUp 0.5s ease 0.2s both" }}>
        {T.rideTogether}
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 3, marginTop: 12, animation: "blink 1.2s ease infinite" }}>
        {T.enteringApp}
      </div>
    </div>
  );
}
