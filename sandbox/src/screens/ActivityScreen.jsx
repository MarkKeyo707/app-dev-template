import { useState } from "react";
import { BtnRow, OptionRow, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function ActivityScreen({ onNext, onBack }) {
  const [selected, setSelected] = useState(null);

  const opts = [
    { id: "cycling", label: T.cycling, sub: T.cyclingSub },
    { id: "running", label: T.running, sub: T.runningSub },
  ];

  return (
    <Screen style={{ paddingBottom: 0 }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.accent, letterSpacing: 3, marginBottom: 16 }}>{T.step1}</div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, marginBottom: 6 }}>{T.whatDoYouDo}</div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: "rgba(255,255,255,0.35)", letterSpacing: 1, marginBottom: 20 }}>{T.tailorExperience}</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {opts.map(o => (
          <OptionRow key={o.id} label={o.label} sub={o.sub} selected={selected === o.id} onClick={() => setSelected(o.id)} />
        ))}
      </div>
      <div style={{ padding: "20px 0" }}>
        <BtnRow label={T.continueBtn} onContinue={() => selected && onNext(selected)} onBack={onBack} disabled={!selected} />
      </div>
    </Screen>
  );
}
