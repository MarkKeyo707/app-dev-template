import { useState, useEffect } from "react";
import { LogoMark } from "../ui/components";
import { C, FONTS, T, SPLASH_HOLD, SPLASH_TOTAL } from "../ui/theme";

export default function SplashScreen({ onNext }) {
  const [visible, setVisible] = useState(false);
  const [phase,   setPhase]   = useState("in");

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 80);
    const t2 = setTimeout(() => setPhase("out"), SPLASH_HOLD);
    const t3 = setTimeout(onNext, SPLASH_TOTAL);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const isOut = phase === "out";

  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: isOut ? C.surface : C.black,
      transition: "background 1.1s cubic-bezier(0.4,0,1,1)",
    }}>
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
        opacity: visible && !isOut ? 1 : 0,
        transform: !visible ? "translateY(-8px)" : isOut ? "translateY(8px)" : "translateY(0)",
        transition: isOut
          ? "opacity 1.1s cubic-bezier(0.4,0,1,1), transform 1.1s cubic-bezier(0.4,0,1,1)"
          : "opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <LogoMark size={44} />
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 40, letterSpacing: 10, color: C.text }}>{T.slipstream}</div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 11, letterSpacing: 1.8, color: "#cccccc", textAlign: "center" }}>{T.tagline}</div>
      </div>
    </div>
  );
}
