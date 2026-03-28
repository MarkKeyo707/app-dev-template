import { useState } from "react";
import { C, FONTS, BTN_HEIGHT, BTN_RADIUS, ROW_RADIUS, INPUT_RADIUS, T } from "./theme";

// ─── LogoMark ─────────────────────────────────────────────────────────────────
export function LogoMark({ size = 32, color = C.accent }) {
  return (
    <div style={{ width: size, height: size, display: "flex", flexDirection: "column", justifyContent: "center", gap: size * 0.12 }}>
      {[0.3, 0.6, 1].map((op, i) => (
        <div key={i} style={{ height: 2, borderRadius: 1, background: color, opacity: op }} />
      ))}
    </div>
  );
}

// ─── Btn ──────────────────────────────────────────────────────────────────────
export function Btn({ label, primary, onClick, disabled, style = {} }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "15px 0",
        borderRadius: BTN_RADIUS,
        border: "none",
        background: primary ? C.accent : "transparent",
        outline: primary ? "none" : `1px solid ${C.faint}`,
        color: primary ? "#0a0a0a" : C.muted,
        fontFamily: FONTS.mono,
        fontSize: 13,
        fontWeight: primary ? 700 : 500,
        letterSpacing: 3,
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.3 : 1,
        transform: pressed ? "scale(0.97)" : "scale(1)",
        transition: "transform 0.1s ease, opacity 0.15s ease",
        boxShadow: primary ? `0 4px 24px ${C.accentGlow}` : "none",
        ...style,
      }}
    >{label}</button>
  );
}

// ─── BackBtn ──────────────────────────────────────────────────────────────────
export function BackBtn({ onClick }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={onClick}
      style={{
        width: 52,
        height: 52,
        borderRadius: BTN_RADIUS,
        flexShrink: 0,
        border: `1px solid ${C.faint}`,
        background: "transparent",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: C.muted,
        fontSize: 18,
        transform: pressed ? "scale(0.95)" : "scale(1)",
        transition: "transform 0.1s ease",
      }}
    >{T.back}</button>
  );
}

// ─── BtnRow ───────────────────────────────────────────────────────────────────
// Back + primary button side by side
export function BtnRow({ label, onContinue, onBack, disabled }) {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <BackBtn onClick={onBack} />
      <Btn label={label} primary onClick={onContinue} disabled={disabled} />
    </div>
  );
}

// ─── OptionRow ────────────────────────────────────────────────────────────────
export function OptionRow({ icon, label, sub, selected, onClick, warn = false }) {
  return (
    <button onClick={onClick} style={{
      width: "100%",
      padding: "15px 16px",
      borderRadius: ROW_RADIUS,
      textAlign: "left",
      border: `1px solid ${selected ? C.accent : C.faint}`,
      background: selected ? C.accentDim : C.cardBg,
      cursor: "pointer",
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      boxShadow: selected ? `0 0 16px ${C.accentGlow}` : "none",
      transition: "all 0.2s ease",
    }}>
      {icon && (
        <div style={{ flexShrink: 0, width: 22, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 1 }}>
          {typeof icon === "string"
            ? <span style={{ fontSize: 20 }}>{icon}</span>
            : icon
          }
        </div>
      )}
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, color: selected ? C.accent : C.text, letterSpacing: 1, marginBottom: sub ? 5 : 0 }}>{label}</div>
        {sub && (
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: warn && selected ? "rgba(255,200,100,0.85)" : C.subText, letterSpacing: 0.5, lineHeight: 1.5 }}>{sub}</div>
        )}
      </div>
      {!icon && (
        <div style={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, marginTop: 2, border: `1px solid ${selected ? "transparent" : C.faint}`, background: selected ? C.accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {selected && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#0a0a0a" }} />}
        </div>
      )}
    </button>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ placeholder, type = "text", value, onChange, maxLength }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      maxLength={maxLength}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%",
        padding: "13px 14px",
        borderRadius: INPUT_RADIUS,
        boxSizing: "border-box",
        border: `1px solid ${focused || value ? C.accent : C.faint}`,
        background: C.inputBg,
        color: C.text,
        fontFamily: FONTS.mono,
        fontSize: 15,
        letterSpacing: 0.5,
        outline: "none",
        transition: "border-color 0.2s",
        caretColor: C.accent,
      }}
    />
  );
}

// ─── SocialBtn ────────────────────────────────────────────────────────────────
export function SocialBtn({ icon, label, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: "100%",
      padding: "12px 16px",
      borderRadius: INPUT_RADIUS,
      textAlign: "left",
      border: `1px solid ${C.faint}`,
      background: C.cardBg,
      display: "flex",
      alignItems: "center",
      gap: 12,
      fontFamily: FONTS.mono,
      fontSize: 14,
      color: C.text,
      letterSpacing: 0.5,
      cursor: "pointer",
      transition: "background 0.15s ease",
    }}
    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
    onMouseLeave={e => e.currentTarget.style.background = C.cardBg}
    >
      <div style={{ width: 28, height: 28, borderRadius: 6, background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>{icon}</div>
      {label}
    </button>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "4px 0" }}>
      <div style={{ flex: 1, height: 1, background: C.faint }} />
      <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 2 }}>OR</span>
      <div style={{ flex: 1, height: 1, background: C.faint }} />
    </div>
  );
}

// ─── ProgressDots ─────────────────────────────────────────────────────────────
export function ProgressDots({ total, current }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center", justifyContent: "center", paddingBottom: 20, flexShrink: 0 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ width: i === current ? 20 : 6, height: 6, borderRadius: 3, background: i === current ? C.accent : C.faint, transition: "all 0.3s ease" }} />
      ))}
    </div>
  );
}

// ─── StepLabel ────────────────────────────────────────────────────────────────
export function StepLabel({ text }) {
  return (
    <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.accent, letterSpacing: 3, marginBottom: 10, flexShrink: 0 }}>{text}</div>
  );
}

// ─── Heading ──────────────────────────────────────────────────────────────────
export function Heading({ text, size = 30 }) {
  return (
    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: size, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginBottom: 6, whiteSpace: "pre-line" }}>{text}</div>
  );
}

// ─── BodyText ─────────────────────────────────────────────────────────────────
export function BodyText({ text, center = false, color = C.muted }) {
  return (
    <div style={{ fontFamily: FONTS.mono, fontSize: 14, color, letterSpacing: 1, lineHeight: 1.7, textAlign: center ? "center" : "left" }}>{text}</div>
  );
}

// ─── SubText ──────────────────────────────────────────────────────────────────
export function SubText({ text, center = false }) {
  return (
    <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.sub, letterSpacing: 1, lineHeight: 1.7, textAlign: center ? "center" : "left" }}>{text}</div>
  );
}

// ─── StatusBar ────────────────────────────────────────────────────────────────
export function StatusBar({ onThemeToggle, isDark = true }) {
  return (
    <div style={{ padding: "14px 22px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
      <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: C.muted }}>9:41</span>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {onThemeToggle && (
          <button onClick={onThemeToggle} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, padding: 4 }}>
            {isDark ? "☀️" : "🌙"}
          </button>
        )}
        <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: C.muted, letterSpacing: 2 }}>●●●</span>
      </div>
    </div>
  );
}

// ─── Phone ────────────────────────────────────────────────────────────────────
// Full iPhone frame at exact 390x844 dimensions
export function Phone({ children, showStatusBar = true, onThemeToggle, isDark = true }) {
  return (
    <div style={{
      width: 390,
      height: 844,
      background: C.surface,
      borderRadius: 48,
      border: "1px solid rgba(255,255,255,0.07)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      boxShadow: "0 40px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.04)",
      flexShrink: 0,
    }}>
      {showStatusBar && <StatusBar onThemeToggle={onThemeToggle} isDark={isDark} />}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
// Standard screen wrapper with correct padding
export function Screen({ children, style = {} }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "24px 24px 28px", ...style }}>
      {children}
    </div>
  );
}

// ─── ScreenTransition ─────────────────────────────────────────────────────────
// Right-to-left slide + fade transition between screens
export function ScreenTransition({ children, screenKey }) {
  return (
    <div
      key={screenKey}
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        animation: "slideIn 0.45s cubic-bezier(0.22,1,0.36,1) both",
      }}
    >
      {children}
    </div>
  );
}

// ─── Global styles ────────────────────────────────────────────────────────────
export const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inconsolata:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  body { background: #080808; }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(30px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes shake {
    0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)}
    40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)}
  }
  @keyframes wave { from{transform:scaleY(0.6)} to{transform:scaleY(1)} }
  input::placeholder { opacity: 0.5; }
  input, button { -webkit-appearance: none; outline: none; }
  ::-webkit-scrollbar { display: none; }
`;
