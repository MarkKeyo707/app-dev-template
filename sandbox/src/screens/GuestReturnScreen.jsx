import { useState, useRef } from "react";
import { Btn, LogoMark, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function GuestReturnScreen({ name, activity, onJoin, onCreateAccount, onChangeSession }) {
  const [code,  setCode]  = useState("");
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);

  const handleInput = (val) => {
    const clean = val.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
    setCode(clean);
  };

  const handleJoin = () => {
    if (code.length === 5) onJoin(code);
    else { setShake(true); setTimeout(() => setShake(false), 500); }
  };

  const boxes = Array.from({ length: 5 }, (_, i) => code[i] || "");

  return (
    <Screen>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LogoMark size={20} />
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 4, color: C.text }}>{T.slipstream}</div>
        </div>
        {name && <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 2 }}>{T.hiPrefix} {name.toUpperCase()}</div>}
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 32 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1 }}>{T.joinARoom}</div>
            <div style={{ padding: "12px 16px", borderRadius: 12, border: `1px solid ${C.faint}`, background: C.cardBg, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 3 }}>{T.lastSession}</div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: C.text, letterSpacing: 1 }}>{name} · {activity.toUpperCase()}</div>
              </div>
              <button onClick={onChangeSession} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.accent, letterSpacing: 2 }}>{T.change}</div>
              </button>
            </div>
          </div>
          <input ref={inputRef} value={code} onChange={e => handleInput(e.target.value)} maxLength={5}
            style={{ position: "absolute", opacity: 0, pointerEvents: "none" }} />
          <div onClick={() => inputRef.current?.focus()} style={{ display: "flex", gap: 8, cursor: "text", animation: shake ? "shake 0.4s ease" : "none" }}>
            {boxes.map((char, i) => {
              const isActive = i === code.length && code.length < 5;
              const isFilled = i < code.length;
              return (
                <div key={i} style={{
                  flex: 1, height: 56, borderRadius: 12,
                  border: `1.5px solid ${isFilled || isActive ? C.accent : C.faint}`,
                  background: isFilled ? C.accentDim : C.inputBg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: C.accent,
                  boxShadow: isFilled ? `0 0 12px ${C.accentGlow}` : isActive ? "0 0 8px rgba(0,212,255,0.15)" : "none",
                  transition: "all 0.15s ease",
                }}>
                  {char}
                  {isActive && !char && <div style={{ width: 2, height: 24, background: C.accent, animation: "blink 1s ease infinite" }} />}
                </div>
              );
            })}
          </div>
          <Btn label={T.joinRoomBtn} primary onClick={handleJoin} disabled={code.length !== 5} />
        </div>
      </div>

      <button onClick={onCreateAccount} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 0" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.sub, textAlign: "center", letterSpacing: 1 }}>
          {T.saveRidesHint} <span style={{ color: C.accent }}>{T.createAnAccountLink}</span>
        </div>
      </button>
    </Screen>
  );
}
