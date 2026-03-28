import { useState } from "react";
import { Btn, BtnRow, Input, SocialBtn, Divider, LogoMark, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function SignInScreen({ onSuccess, onSignUp, onBack }) {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const valid = email.includes("@") && password.length >= 6;

  return (
    <Screen style={{ overflowY: "auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <LogoMark size={22} />
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 5, color: C.text }}>{T.slipstream}</div>
      </div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginBottom: 20, whiteSpace: "pre-line" }}>{T.welcomeBack}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
        <Input placeholder={T.emailPlaceholder} type="email" value={email} onChange={setEmail} />
        <Input placeholder={T.passwordPlaceholder} type="password" value={password} onChange={setPassword} />
      </div>
      <BtnRow label={T.signInBtn} onContinue={onSuccess} onBack={onBack} disabled={!valid} />
      <button onClick={() => {}} style={{ background: "none", border: "none", cursor: "pointer", marginTop: 12, marginBottom: 4 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: C.sub, letterSpacing: 1, textAlign: "center" }}>{T.forgotPassword}</div>
      </button>
      <Divider />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <SocialBtn icon="G" label={T.continueGoogle} onClick={onSuccess} />
        <SocialBtn icon="" label={T.continueApple} onClick={onSuccess} />
        <SocialBtn icon="f" label={T.continueFacebook} onClick={onSuccess} />
      </div>
      <div style={{ marginTop: "auto", paddingTop: 20, textAlign: "center", fontFamily: FONTS.mono, fontSize: 13, color: C.sub, letterSpacing: 1 }}>
        {T.noAccount}{" "}
        <button onClick={onSignUp} style={{ background: "none", border: "none", color: C.accent, fontFamily: FONTS.mono, fontSize: 13, cursor: "pointer", letterSpacing: 1, padding: 0 }}>
          {T.createOne}
        </button>
      </div>
    </Screen>
  );
}
