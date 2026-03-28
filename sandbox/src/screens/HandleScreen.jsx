import { useState } from "react";
import { BtnRow, OptionRow, Input, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function HandleScreen({ onGuest, onCreateAccount, onBack }) {
  const [name, setName] = useState("");
  const [mode, setMode] = useState(null);
  const nameReady = name.trim().length > 0;

  return (
    <Screen style={{ overflowY: "auto" }}>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginBottom: 6, whiteSpace: "pre-line" }}>{T.whatShouldWeCall}</div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: C.muted, letterSpacing: 1, marginBottom: 20 }}>{T.howOtherRiders}</div>
      <Input placeholder={T.yourNickname} value={name} onChange={setName} maxLength={20} />
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, textAlign: "right", marginTop: 4, marginBottom: 16 }}>{name.length}/20</div>
      {nameReady && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.sub, letterSpacing: 3, marginBottom: 4 }}>{T.howDoYouWant}</div>
          <OptionRow label={T.continueAsGuest} sub={T.continueAsGuestSub} selected={mode === "guest"} onClick={() => setMode(mode === "guest" ? null : "guest")} />
          <OptionRow label={T.createAnAccount} sub={T.createAnAccountSub} selected={mode === "account"} onClick={() => setMode(mode === "account" ? null : "account")} />
        </div>
      )}
      <div style={{ marginTop: "auto", paddingTop: 8 }}>
        <BtnRow
          label={T.letsRide}
          onContinue={() => {
            if (!mode) return;
            if (mode === "guest") onGuest(name);
            else onCreateAccount(name);
          }}
          onBack={onBack}
          disabled={!mode}
        />
      </div>
    </Screen>
  );
}
