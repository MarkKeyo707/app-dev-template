import { Btn, LogoMark, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function WelcomeScreen({ onGuest, onSignIn }) {
  return (
    <Screen>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
        <LogoMark size={28} />
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginTop: 8, whiteSpace: "pre-line" }}>{T.welcomeTo}</div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: C.muted, letterSpacing: 1, lineHeight: 1.7, whiteSpace: "pre-line" }}>{T.welcomeBody}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Btn label={T.getStarted} primary onClick={onGuest} />
        <Btn label={T.haveAccount} onClick={onSignIn} />
        <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.sub, textAlign: "center", letterSpacing: 1, lineHeight: 1.7, marginTop: 4 }}>
          {T.noAccountNeeded}<br/>{T.createOneHint}
        </div>
      </div>
    </Screen>
  );
}
