import { useState } from "react";
import { Btn, BtnRow, OptionRow, Screen, ProgressDots } from "../ui/components";
import { C, FONTS, T } from "../ui/theme";

function generateCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

function StepHeader({ stepLabel, title, sub }) {
  return (
    <div style={{ marginBottom: 24, flexShrink: 0 }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.accent, letterSpacing: 3, marginBottom: 10 }}>{stepLabel}</div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginBottom: 6 }}>{title}</div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: "rgba(255,255,255,0.35)", letterSpacing: 1, lineHeight: 1.6 }}>{sub}</div>
    </div>
  );
}

function StepActivity({ onNext, onBack }) {
  const [selected, setSelected] = useState(null);
  return (
    <Screen style={{ paddingBottom: 0 }}>
      <StepHeader stepLabel={T.step1} title={T.whatActivity} sub={T.activitySub} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>
        <OptionRow label={T.cycling} sub={T.cyclingSub} selected={selected === "cycling"} onClick={() => setSelected("cycling")} />
        <OptionRow label={T.running} sub={T.runningSub} selected={selected === "running"} onClick={() => setSelected("running")} />
      </div>
      <div style={{ padding: "20px 0" }}>
        <BtnRow label={T.continueBtn} onContinue={() => selected && onNext(selected)} onBack={onBack} disabled={!selected} />
      </div>
    </Screen>
  );
}

function StepSensor({ activity, onNext, onBack }) {
  const [selected, setSelected] = useState(null);
  const isRunner = activity === "running";
  const opts = [
    ...(isRunner ? [
      { id: "watch", label: T.fitnessWatch,  sub: T.fitnessWatchSub },
      { id: "hrm",   label: T.heartRate,     sub: T.heartRateSub    },
    ] : [
      { id: "computer", label: T.bikeComputer, sub: T.bikeComputerSub },
      { id: "sensor",   label: T.speedSensor,  sub: T.speedSensorSub  },
    ]),
    { id: "phone", label: T.thisPhone, sub: T.thisPhoneSub },
  ];
  return (
    <Screen style={{ paddingBottom: 0 }}>
      <StepHeader stepLabel={T.step2} title={T.yourSensor} sub={T.sensorSub} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>
        {opts.map(o => <OptionRow key={o.id} label={o.label} sub={o.sub} selected={selected === o.id} onClick={() => setSelected(o.id)} />)}
      </div>
      <div style={{ padding: "20px 0" }}>
        <BtnRow label={T.continueBtn} onContinue={() => selected && onNext(selected)} onBack={onBack} disabled={!selected} />
      </div>
    </Screen>
  );
}

function StepSpeaker({ onNext, onBack }) {
  const [selected, setSelected] = useState("priority");
  const opts = [
    { id: "priority",  label: T.prioritySpeaker,  sub: T.prioritySpeakerSub,  warn: false },
    { id: "exclusive", label: T.exclusiveSpeaker,  sub: T.exclusiveSpeakerSub, warn: true  },
    { id: "open",      label: T.openRoom,          sub: T.openRoomSub,         warn: true  },
  ];
  return (
    <Screen style={{ paddingBottom: 0 }}>
      <StepHeader stepLabel="STEP 3 OF 4 · SPEAKER MODE" title={T.speakerMode} sub={T.speakerModeSub} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>
        {opts.map(o => <OptionRow key={o.id} label={o.label} sub={o.sub} selected={selected === o.id} onClick={() => setSelected(o.id)} warn={o.warn} />)}
      </div>
      <div style={{ padding: "20px 0" }}>
        <BtnRow label={T.continueBtn} onContinue={() => onNext(selected)} onBack={onBack} />
      </div>
    </Screen>
  );
}

function StepMic({ onNext, onBack }) {
  const [selected, setSelected] = useState("vad");
  const opts = [
    { id: "vad",  label: T.vad,        sub: T.vadSub        },
    { id: "ptt",  label: T.pushToTalk, sub: T.pushToTalkSub },
    { id: "open", label: T.openMic,    sub: T.openMicSub    },
  ];
  return (
    <Screen style={{ paddingBottom: 0 }}>
      <StepHeader stepLabel="STEP 4 OF 4 · MIC MODE" title={T.micMode} sub={T.micModeSub} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>
        {opts.map(o => <OptionRow key={o.id} label={o.label} sub={o.sub} selected={selected === o.id} onClick={() => setSelected(o.id)} />)}
      </div>
      <div style={{ padding: "20px 0" }}>
        <BtnRow label={T.continueBtn} onContinue={() => onNext(selected)} onBack={onBack} />
      </div>
    </Screen>
  );
}

function CodeScreen({ onBack, onStart }) {
  const [code]      = useState(generateCode());
  const [copied,    setCopied]    = useState(false);
  const [shareAnim, setShareAnim] = useState(false);

  const handleCopy = () => {
    setCopied(true); setShareAnim(true);
    setTimeout(() => setCopied(false), 2000);
    setTimeout(() => setShareAnim(false), 600);
  };

  return (
    <Screen style={{ overflowY: "auto" }}>
      <div style={{ marginBottom: 28 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: C.sub, letterSpacing: 2 }}>{T.back}</div>
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 4, color: C.text, lineHeight: 1.1, marginBottom: 6 }}>{T.yourRoom}</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: C.muted, letterSpacing: 1, lineHeight: 1.6 }}>{T.yourRoomSub}</div>
        </div>
        <div style={{ padding: "20px", borderRadius: 14, border: "1px solid rgba(0,212,255,0.25)", background: C.accentDim, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, boxShadow: "0 0 40px rgba(0,212,255,0.08)" }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 4 }}>{T.roomCode}</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, letterSpacing: 16, color: C.accent, lineHeight: 1 }}>{code}</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 1 }}>{T.singleUse}</div>
        </div>
        <button onClick={handleCopy} style={{
          width: "100%", padding: "14px 0", borderRadius: 14,
          border: `1px solid ${copied ? C.accent : C.faint}`,
          background: copied ? C.accentDim : C.cardBg,
          fontFamily: FONTS.mono, fontSize: 12, fontWeight: 500, letterSpacing: 3,
          color: copied ? C.accent : C.muted, cursor: "pointer",
          transform: shareAnim ? "scale(0.97)" : "scale(1)", transition: "all 0.15s ease",
        }}>{copied ? T.codeCopied : T.copyCode}</button>
        <Btn label={T.startRide} primary onClick={onStart} />
      </div>
    </Screen>
  );
}

// ─── Create Room Flow controller ──────────────────────────────────────────────
const STEPS = ["activity", "sensor", "speaker", "mic", "code"];

export default function CreateRoomFlow({ onBack, onStart }) {
  const [step,     setStep]     = useState(0);
  const [activity, setActivity] = useState(null);

  const goNext = () => setStep(s => s + 1);
  const goBack = () => {
    if (step === 0) onBack();
    else setStep(s => s - 1);
  };

  const isCodeStep = step === STEPS.length - 1;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div key={STEPS[step]} style={{ flex: 1, display: "flex", flexDirection: "column", animation: "slideIn 0.4s cubic-bezier(0.22,1,0.36,1) both" }}>
        {step === 0 && <StepActivity onNext={(a) => { setActivity(a); goNext(); }} onBack={goBack} />}
        {step === 1 && <StepSensor   activity={activity} onNext={goNext} onBack={goBack} />}
        {step === 2 && <StepSpeaker  onNext={goNext} onBack={goBack} />}
        {step === 3 && <StepMic      onNext={goNext} onBack={goBack} />}
        {step === 4 && <CodeScreen   onBack={goBack} onStart={onStart} />}
      </div>
      {!isCodeStep && (
        <ProgressDots total={4} current={step} />
      )}
    </div>
  );
}
