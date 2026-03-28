import { useState } from "react";
import { BtnRow, OptionRow, Screen } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

export default function SetupScreen({ activity, onNext, onBack }) {
  const [selected, setSelected] = useState(null);
  const isRunner = activity === "running";

  const opts = [
    ...(isRunner ? [
      { id: "watch",    label: T.fitnessWatch,  sub: T.fitnessWatchSub },
      { id: "hrm",      label: T.heartRate,     sub: T.heartRateSub    },
    ] : [
      { id: "computer", label: T.bikeComputer,  sub: T.bikeComputerSub },
      { id: "sensor",   label: T.speedSensor,   sub: T.speedSensorSub  },
    ]),
    { id: "phone",  label: T.thisPhone,    sub: T.thisPhoneSub  },
    { id: "skip",   label: T.skipForNow,   sub: T.skipForNowSub },
  ];

  return (
    <Screen style={{ paddingBottom: 0 }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.accent, letterSpacing: 3, marginBottom: 16 }}>{T.step2}</div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, marginBottom: 6 }}>{T.yourSetup}</div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: "rgba(255,255,255,0.35)", letterSpacing: 1, marginBottom: 20 }}>{T.howGetStats}</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>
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
