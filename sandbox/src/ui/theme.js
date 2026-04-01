// ─── Slipstream Design System ─────────────────────────────────────────────────
// Single source of truth for colors, typography, spacing and constants.
// Import from this file in every screen and component.

// ─── Color themes ─────────────────────────────────────────────────────────────
export const DARK = {
  surface:    "#111111",
  surfaceAlt: "#161616",
  accent:     "#00D4FF",
  accentDim:  "rgba(0,212,255,0.10)",
  accentGlow: "rgba(0,212,255,0.22)",
  text:       "#eeeeee",
  muted:      "#999999",
  sub:        "#555555",
  subText:    "rgba(255,255,255,0.35)",
  faint:      "#2a2a2a",
  inputBg:    "rgba(255,255,255,0.03)",
  cardBg:     "rgba(255,255,255,0.02)",
  black:      "#000000",
  bg:         "radial-gradient(ellipse at 50% 0%, #060f14 0%, #0a0a0a 65%)",
};

export const LIGHT = {
  surface:    "#F7F7F3",
  surfaceAlt: "#EFEFEB",
  accent:     "#0099BB",
  accentDim:  "rgba(0,153,187,0.10)",
  accentGlow: "rgba(0,153,187,0.18)",
  text:       "#111111",
  muted:      "#555555",
  sub:        "#888888",
  subText:    "rgba(0,0,0,0.35)",
  faint:      "#DDDDD8",
  inputBg:    "rgba(0,0,0,0.03)",
  cardBg:     "rgba(0,0,0,0.02)",
  black:      "#000000",
  bg:         "radial-gradient(ellipse at 50% 0%, #e0eff2 0%, #efefeb 65%)",
};

// Default theme
export const C = DARK;

// ─── Typography ───────────────────────────────────────────────────────────────
export const FONTS = {
  display: "'Bebas Neue', sans-serif",
  mono:    "'Inconsolata', monospace",
};

export const FONT_URL = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inconsolata:wght@400;500;600;700&display=swap";

// ─── Spacing & sizing ─────────────────────────────────────────────────────────
export const PHONE_W        = 390;   // iPhone 14/15 width
export const PHONE_H        = 844;   // iPhone 14/15 height
export const SCREEN_PADDING = 24;    // Standard horizontal padding
export const BTN_HEIGHT     = 52;    // Primary button height (paddingVertical 15 + font)
export const BTN_RADIUS     = 14;    // Button border radius
export const ROW_RADIUS     = 14;    // Option row border radius
export const INPUT_RADIUS   = 12;    // Input field border radius

// ─── Animation timings ────────────────────────────────────────────────────────
export const TRANSITION_IN  = 450;   // Screen slide in (ms)
export const TRANSITION_OUT = 250;   // Screen fade out (ms)
export const SPLASH_HOLD    = 2000;  // Splash hold before exit (ms)
export const SPLASH_TOTAL   = 3100;  // Total splash duration (ms)

// ─── Strings (i18n prep) ──────────────────────────────────────────────────────
export const T = {
  // App
  slipstream:           "SLIPSTREAM",
  tagline:              "RIDE TOGETHER · STAY CONNECTED",
  // Welcome
  welcomeTo:            "WELCOME TO\nSLIPSTREAM",
  welcomeBody:          "Group voice for cyclists and runners.\nJump in or create an account.",
  getStarted:           "GET STARTED →",
  haveAccount:          "I HAVE AN ACCOUNT",
  noAccountNeeded:      "No account needed to join a ride",
  createOneHint:        "Create one for history, connections and more",
  // Auth
  welcomeBack:          "WELCOME\nBACK",
  createAccount:        "CREATE\nACCOUNT",
  signInBtn:            "SIGN IN →",
  createAccountBtn:     "CREATE ACCOUNT →",
  forgotPassword:       "Forgot password?",
  noAccount:            "No account?",
  createOne:            "Create one",
  alreadyHaveAccount:   "Already have an account?",
  signInLink:           "Sign in",
  emailPlaceholder:     "Email address",
  passwordPlaceholder:  "Password",
  confirmPlaceholder:   "Confirm password",
  passwordMin:          "Password (min 6 characters)",
  continueGoogle:       "Continue with Google",
  continueApple:        "Continue with Apple",
  continueFacebook:     "Continue with Facebook",
  // Onboarding
  step1:                "STEP 1 OF 3 · ACTIVITY",
  step2:                "STEP 2 OF 3 · SETUP",
  step3:                "STEP 3 OF 3 · PAIR",
  whatDoYouDo:          "WHAT DO YOU DO?",
  tailorExperience:     "This helps us tailor your experience",
  yourSetup:            "YOUR SETUP",
  howGetStats:          "How should Slipstream get your stats?",
  continueBtn:          "CONTINUE →",
  back:                 "←",
  cycling:              "CYCLING",
  cyclingSub:           "Road, gravel or mountain",
  running:              "RUNNING",
  runningSub:           "Road, trail or track",
  bikeComputer:         "BIKE COMPUTER",
  bikeComputerSub:      "Garmin, Wahoo, Hammerhead — already paired to your sensors",
  speedSensor:          "SPEED SENSOR",
  speedSensorSub:       "Standalone BLE sensor on your bike or shoe",
  fitnessWatch:         "FITNESS WATCH",
  fitnessWatchSub:      "Apple Watch, Garmin, Whoop — already paired to your phone",
  heartRate:            "HEART RATE MONITOR",
  heartRateSub:         "BLE chest strap or armband — detected nearby",
  thisPhone:            "THIS PHONE",
  thisPhoneSub:         "GPS tracking — no extra hardware needed",
  skipForNow:           "SKIP FOR NOW",
  skipForNowSub:        "Set this up later in settings",
  // Handle
  whatShouldWeCall:     "WHAT SHOULD WE\nCALL YOU?",
  howOtherRiders:       "How other riders in your group will see you.",
  yourNickname:         "Your name or nickname",
  howDoYouWant:         "HOW DO YOU WANT TO RIDE?",
  continueAsGuest:      "CONTINUE AS GUEST",
  continueAsGuestSub:   "Jump straight in — no account needed",
  createAnAccount:      "CREATE AN ACCOUNT",
  createAnAccountSub:   "Save ride history · Sync to Strava · Persistent rooms",
  letsRide:             "LET'S RIDE →",
  // Ready
  youreAllSet:          "YOU'RE ALL SET",
  rideTogether:         "RIDE TOGETHER · STAY CONNECTED",
  enteringApp:          "ENTERING APP···",
  // Guest return
  welcomeBackName:      "WELCOME BACK",
  lastSession:          "LAST SESSION",
  jumpBackIn:           "JUMP BACK IN →",
  startFresh:           "START FRESH",
  change:               "CHANGE",
  saveRidesHint:        "Want to save your rides?",
  createAnAccountLink:  "Create an account",
  // Room join
  joinARoom:            "JOIN A ROOM",
  joinRoomSub:          "Enter the 5-character code shared by your group leader",
  joinRoomBtn:          "JOIN ROOM →",
  startARoom:           "START A ROOM",
  startARoomSub:        "Get a code to share with your group",
  createRoomBtn:        "CREATE ROOM",
  // Create room flow
  whatActivity:         "WHAT'S YOUR ACTIVITY?",
  activitySub:          "This helps us tailor your sensor options",
  yourSensor:           "YOUR SENSOR",
  sensorSub:            "How should Slipstream get your stats?",
  speakerMode:          "SPEAKER MODE",
  speakerModeSub:       "How should speaking permissions work in this room?",
  prioritySpeaker:      "PRIORITY SPEAKER",
  prioritySpeakerSub:   "You can be heard above the group, but others can speak freely.",
  exclusiveSpeaker:     "EXCLUSIVE SPEAKER",
  exclusiveSpeakerSub:  "Only you can talk. Recommended for large groups or planned events.",
  openRoom:             "OPEN ROOM",
  openRoomSub:          "Everyone equal, no priority. Not recommended for large groups.",
  micMode:              "MIC MODE",
  micModeSub:           "How should your microphone behave during the ride?",
  pushToTalk:           "PUSH TO TALK",
  pushToTalkSub:        "Hold the button to speak. Full control over when you transmit.",
  openMic:              "OPEN MIC",
  openMicSub:           "Mic stays open. Best for small groups in quiet conditions.",
  vad:                  "VOICE ACTIVATED",
  vadSub:               "Mic opens when you speak, closes when you stop. Recommended.",
  // Room code
  yourRoom:             "YOUR ROOM",
  yourRoomSub:          "Share this code with your group before you set off",
  roomCode:             "ROOM CODE",
  singleUse:            "Single use · Expires when room closes",
  copyCode:             "COPY CODE",
  codeCopied:           "CODE COPIED ✓",
  startRide:            "START RIDE →",
  // Room screen
  holdToTalk:           "HOLD TO TALK",
  transmitting:         "TRANSMITTING···",
  leave:                "LEAVE",
  favorites:            "FAVORITES",
  starRidersBelow:      "STAR RIDERS BELOW",
  race:                 "RACE",
  allRiders:            "ALL RIDERS",
  dragToReorder:        "DRAG TO REORDER",
  starToFavorite:       "★ TO FAVORITE",
  maxThree:             "MAX 3",
  hiPrefix:             "HI,",
  you:                  "YOU",
  riders:               "RIDERS",
  speed:                "SPEED",
  dist:                 "DIST",
  time:                 "TIME",
};
