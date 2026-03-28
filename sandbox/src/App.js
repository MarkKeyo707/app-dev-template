import { useState } from "react";
import { GLOBAL_STYLES, Phone, ScreenTransition, ProgressDots } from "./ui/components";
import { C } from "./ui/theme";

// ─── Screen imports ───────────────────────────────────────────────────────────
import SplashScreen    from "./screens/SplashScreen";
import WelcomeScreen   from "./screens/WelcomeScreen";
import GuestReturnScreen from "./screens/GuestReturnScreen";
import ActivityScreen  from "./screens/ActivityScreen";
import SetupScreen     from "./screens/SetupScreen";
import HandleScreen    from "./screens/HandleScreen";
import ReadyScreen     from "./screens/ReadyScreen";
import SignInScreen    from "./screens/SignInScreen";
import SignUpScreen    from "./screens/SignUpScreen";
import JoinScreen      from "./screens/JoinScreen";
import CreateRoomFlow  from "./screens/CreateRoomFlow";
import RoomScreen      from "./screens/RoomScreen";

const AUTH_MODES = [
  { id: "new",   label: "New User" },
  { id: "guest", label: "Guest Return" },
  { id: "auth",  label: "Authenticated" },
];

export default function App() {
  const [screen,      setScreen]      = useState("splash");
  const [activity,    setActivity]    = useState(null);
  const [displayName, setDisplayName] = useState("");
  const [roomCode,    setRoomCode]    = useState("");
  const [authMode,    setAuthMode]    = useState("new");
  const [activityBack, setActivityBack] = useState("welcome");

  const onboardingSteps = ["activity", "setup", "handle"];

  const go = (s) => setScreen(s);

  const handleSplashDone = () => {
    if (authMode === "auth")  { setDisplayName("Mark"); go("join"); }
    else if (authMode === "guest") { setDisplayName("Mark"); setActivity("cycling"); go("guestreturn"); }
    else go("welcome");
  };

  const resetToMode = (mode) => {
    setAuthMode(mode);
    setDisplayName("");
    setActivity(null);
    setRoomCode("");
    go("splash");
  };

  return (
    <>
      <style>{GLOBAL_STYLES}</style>
      <div style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at 50% 0%, #060f14, #0a0a0a)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 40,
        gap: 20,
      }}>
        {/* Dev auth mode toggle */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ fontFamily: "monospace", fontSize: 10, color: "#444", letterSpacing: 2, marginRight: 4 }}>DEV</div>
          {AUTH_MODES.map(m => (
            <button key={m.id} onClick={() => resetToMode(m.id)} style={{
              fontFamily: "monospace", fontSize: 11, letterSpacing: 1,
              padding: "5px 12px", borderRadius: 6, cursor: "pointer", border: "none",
              background: authMode === m.id ? "#00D4FF" : "#1a1a1a",
              color: authMode === m.id ? "#000" : "#666",
              transition: "all 0.15s",
            }}>{m.label}</button>
          ))}
        </div>

        <Phone>
          <ScreenTransition screenKey={screen}>
            {screen === "splash" && (
              <SplashScreen onNext={handleSplashDone} />
            )}
            {screen === "welcome" && (
              <WelcomeScreen
                onGuest={() => { setActivityBack("welcome"); go("activity"); }}
                onSignIn={() => go("signin")}
              />
            )}
            {screen === "guestreturn" && (
              <GuestReturnScreen
                name={displayName}
                activity={activity || "cycling"}
                onJoin={(code) => { setRoomCode(code); go("room"); }}
                onCreateAccount={() => go("signup")}
                onChangeSession={() => { setActivityBack("guestreturn"); go("activity"); }}
              />
            )}
            {screen === "signin" && (
              <SignInScreen
                onSuccess={() => go("join")}
                onSignUp={() => go("signup")}
                onBack={() => go("welcome")}
              />
            )}
            {screen === "signup" && (
              <SignUpScreen
                onSuccess={() => go("join")}
                onSignIn={() => go("signin")}
                onBack={() => go("signin")}
              />
            )}
            {screen === "activity" && (
              <ActivityScreen
                onNext={(a) => { setActivity(a); go("setup"); }}
                onBack={() => { setActivityBack("welcome"); go(activityBack); }}
              />
            )}
            {screen === "setup" && (
              <SetupScreen
                activity={activity}
                onNext={() => go("handle")}
                onBack={() => go("activity")}
              />
            )}
            {screen === "handle" && (
              <HandleScreen
                onGuest={(n) => { setDisplayName(n); go("ready"); }}
                onCreateAccount={(n) => { setDisplayName(n); go("signup"); }}
                onBack={() => go("setup")}
              />
            )}
            {screen === "ready" && (
              <ReadyScreen
                name={displayName}
                onEnter={() => go("join")}
              />
            )}
            {screen === "join" && (
              <JoinScreen
                name={displayName}
                onJoin={(code) => { setRoomCode(code); go("room"); }}
                onCreateRoom={() => go("create")}
              />
            )}
            {screen === "create" && (
              <CreateRoomFlow
                onBack={() => go("join")}
                onStart={() => go("room")}
              />
            )}
            {screen === "room" && (
              <RoomScreen
                code={roomCode}
                name={displayName}
                onLeave={() => go("join")}
              />
            )}
          </ScreenTransition>

          {/* Progress dots — onboarding only */}
          {onboardingSteps.includes(screen) && (
            <ProgressDots
              total={3}
              current={onboardingSteps.indexOf(screen)}
            />
          )}
        </Phone>
      </div>
    </>
  );
}
