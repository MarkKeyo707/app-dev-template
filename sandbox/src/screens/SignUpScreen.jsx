import { useState } from "react";
import { Btn, BtnRow, Input, SocialBtn, Divider, LogoMark, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function SignUpScreen({ onSuccess, onSignIn, onBack }) {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const valid = email.includes("@") && password.length >= 6 && password === confirm;

  return (
    <Screen style={{ overflowY: "auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <LogoMark size={22} />
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 5, color: C.text }}>{T.slipstream}</div>
      </div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginBottom: 20, whiteSpace: "pre-line" }}>{T.createAccount}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
        <Input placeholder={T.emailPlaceholder} type="email" value={email} onChange={setEmail} />
        <Input placeholder={T.passwordMin} type="password" value={password} onChange={setPassword} />
        <Input placeholder={T.confirmPlaceholder} type="password" value={confirm} onChange={setConfirm} />
      </div>
      <BtnRow label={T.createAccountBtn} onContinue={onSuccess} onBack={onBack} disabled={!valid} />
      <Divider />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <SocialBtn icon="G" label={T.continueGoogle} onClick={onSuccess} />
        <SocialBtn icon="" label={T.continueApple} onClick={onSuccess} />
        <SocialBtn icon="f" label={T.continueFacebook} onClick={onSuccess} />
      </div>
      <div style={{ marginTop: "auto", paddingTop: 20, textAlign: "center", fontFamily: FONTS.mono, fontSize: 13, color: C.sub, letterSpacing: 1 }}>
        {T.alreadyHaveAccount}{" "}
        <button onClick={onSignIn} style={{ background: "none", border: "none", color: C.accent, fontFamily: FONTS.mono, fontSize: 13, cursor: "pointer", letterSpacing: 1, padding: 0 }}>
          {T.signInLink}
        </button>
      </div>
    </Screen>
  );
}
