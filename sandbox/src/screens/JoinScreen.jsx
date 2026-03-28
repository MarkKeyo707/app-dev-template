import { useState, useRef } from "react";
import { Btn, LogoMark, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function JoinScreen({ onJoin, onCreateRoom, name }) {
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
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginBottom: 6 }}>{T.joinARoom}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: C.muted, letterSpacing: 1, lineHeight: 1.6 }}>{T.joinRoomSub}</div>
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

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: C.faint }} />
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 2 }}>OR</div>
          <div style={{ flex: 1, height: 1, background: C.faint }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 4, color: C.text, marginBottom: 6 }}>{T.startARoom}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: C.muted, letterSpacing: 1, lineHeight: 1.6 }}>{T.startARoomSub}</div>
          </div>
          <Btn label={T.createRoomBtn} onClick={onCreateRoom} />
        </div>
      </div>
    </Screen>
  );
}
