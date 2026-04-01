# SLIPSTREAM — Project Brief for Claude
> Read this at the start of every session. This is the single source of truth for the project.

---

## What is Slipstream?

A walkie-talkie style group voice app for cyclists and runners. Users create or join ephemeral rooms with a 5-character code, then communicate via push-to-talk or voice-activated mic while riding. Live stats (speed, distance) from paired sensors display for all riders in the room.

**Core value:** Real-time group voice for outdoor group rides/runs. No accounts required to join.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Mobile app | React Native + Expo (TypeScript) |
| Design sandbox | React (Create React App) — web preview |
| Fonts | Bebas Neue (display) + Inconsolata (mono) via Google Fonts |
| Voice (planned) | Agora SDK — VAD + noise suppression |
| Backend (planned) | Supabase — auth + realtime |
| Auth storage | Expo SecureStore (token) + AsyncStorage (guest session) |

---

## Repo

Single GitHub repo: **https://github.com/MarkKeyo707/slipstream** (private)

```
E:\OneDrive\8. Design\AppDesign\Slipstream\   ← root repo (one git repo, everything here)
├── CLAUDE.md                                  ← this file — update at end of every session
├── sandbox/                                   ← React web design sandbox (fast iteration)
│   └── src/
│       ├── App.js                             ← Screen router + dev auth toggle
│       ├── ui/
│       │   ├── theme.js                       ← Colors, fonts, spacing, T strings (i18n)
│       │   └── components.jsx                 ← ALL shared components (single source of truth)
│       └── screens/
│           ├── SplashScreen.jsx
│           ├── WelcomeScreen.jsx
│           ├── GuestReturnScreen.jsx
│           ├── ActivityScreen.jsx
│           ├── SetupScreen.jsx
│           ├── HandleScreen.jsx
│           ├── ReadyScreen.jsx
│           ├── SignInScreen.jsx
│           ├── SignUpScreen.jsx
│           ├── JoinScreen.jsx
│           ├── CreateRoomFlow.jsx             ← 4-step flow: activity→sensor→speaker→mic→code
│           └── RoomScreen.jsx                 ← Full design complete
└── slipstream/                                ← React Native Expo app (production)
    ├── app/(tabs)/index.tsx                   ← Main app file
    └── tsconfig.json
```

---

## Design System

### Colors (DARK theme — default)
```js
accent:    "#00D4FF"   // Cyan — primary brand color
surface:   "#111111"   // Card/screen background
text:      "#eeeeee"   // Primary text
muted:     "#999999"   // Secondary text
sub:       "#555555"   // Tertiary text
subText:   "rgba(255,255,255,0.35)"  // Option row description text
faint:     "#2a2a2a"   // Borders, dividers
inputBg:   "rgba(255,255,255,0.03)"
cardBg:    "rgba(255,255,255,0.02)"
black:     "#000000"   // Splash background
```

### Typography
- **Display:** Bebas Neue 400 — headings, wordmark, titles only
- **Mono:** Inconsolata 400/500/600/700 — everything else
- Never use other fonts

### Sizing (exact iPhone 14/15)
- Phone frame: 390×844px
- Screen padding: 24px horizontal
- Button height: ~52px (padding 15px top/bottom)
- Button radius: 14px
- Option row radius: 14px
- Input radius: 12px

### Key rules
- All mockups must be 390×844px — no scaling
- Subtext inside option rows: `rgba(255,255,255,0.35)`
- Step labels: cyan (`C.accent`), letterSpacing 3, fontSize 12
- Every hardcoded string goes in `T = {}` in theme.js (i18n prep)
- BackBtn always sits LEFT of the primary CTA button, same row

---

## Shared Components (components.jsx)

These are the ONLY components that should be used. Never redefine them inline.

| Component | Purpose |
|---|---|
| `LogoMark` | Three-line slipstream logo mark |
| `Btn` | Primary or secondary button |
| `BackBtn` | Small square ← button |
| `BtnRow` | BackBtn + Btn side by side |
| `OptionRow` | Selectable bubble row with label + sub |
| `Input` | Text input field |
| `SocialBtn` | Google/Apple/Facebook auth button |
| `Divider` | OR divider line |
| `ProgressDots` | Onboarding step dots |
| `StepLabel` | Cyan step label (STEP 1 OF 3 · ACTIVITY) |
| `Heading` | Bebas Neue heading |
| `BodyText` | Standard body copy |
| `SubText` | Hint/footnote text |
| `StatusBar` | Fake iPhone status bar |
| `Phone` | 390×844 iPhone frame wrapper |
| `Screen` | Standard padded screen container |
| `ScreenTransition` | Slide+fade screen transition |

---

## Screen Flow & Navigation

```
SPLASH
  ↓ (always)
  ├── authenticated user → JOIN ROOM (no create room option)
  ├── returning guest → GUEST RETURN → JOIN ROOM (no create room option)
  └── new user → WELCOME
        ├── GET STARTED → ACTIVITY → SETUP → HANDLE → READY → JOIN ROOM
        │     (back buttons on all steps except none needed on welcome)
        └── I HAVE AN ACCOUNT → SIGN IN → JOIN ROOM
                                    └── SIGN UP → JOIN ROOM

JOIN ROOM (authenticated or post-onboarding)
  ├── type code → ROOM SCREEN
  └── CREATE ROOM → 4-step flow:
        STEP 1: Activity (cycling/running)
        STEP 2: Sensor (adapts to activity)
        STEP 3: Speaker Mode (priority/exclusive/open)
        STEP 4: Mic Mode (VAD/PTT/open mic)
        → CODE SCREEN → ROOM SCREEN
```

### Back button rules
- Welcome: no back button
- Activity: back → Welcome (or Guest Return if arrived via CHANGE SESSION)
- Setup: back → Activity
- Handle: back → Setup
- Sign In: back → Welcome
- Sign Up: back → Sign In
- Create Room steps: back → previous step (step 1 back → Join Room)

---

## Guest Return Screen

Returning guests land here instead of Welcome. Shows:
- Header: logo + "HI, NAME"
- Last session card (name · ACTIVITY) with a cyan **CHANGE** link
- 5-box room code input + JOIN ROOM button (same as JoinScreen)
- No "Create Room" option — guests can only join
- "Want to save your rides? Create an account" link at bottom

**CHANGE link behavior:** Taps through to Activity screen. Back button on Activity returns to Guest Return (not Welcome). Full flow runs: Activity → Setup → Handle → Ready → Join Room. `activityBack` state in App.js controls this routing.

---

## Auth System

Three auth states checked on splash:
```
"loading"         → checking SecureStore
"authenticated"   → skip welcome → Join Room (with Create Room available)
"guest_return"    → show Guest Return screen (Join only, no Create Room)
"unauthenticated" → show Welcome flow
```

Guest sessions saved locally (name + activity). On return:
- Guest session found → Guest Return screen
- No session → full Welcome flow

Helper functions in index.tsx (stubbed, ready for Supabase):
- `checkSavedSession()` → AuthStatus
- `saveSession(data)` → void
- `clearSession()` → void
- `getGuestSession()` → GuestSession | null
- `saveGuestSession(name, activity)` → void
- `clearGuestSession()` → void

---

## Dev Auth Mode Toggle (sandbox only)

`App.js` has a row of 3 buttons above the phone frame for previewing auth states:
- **New User** → splash → welcome flow
- **Guest Return** → splash → guest return screen (placeholder: name=Mark, activity=cycling)
- **Authenticated** → splash → join room directly (placeholder: name=Mark)

Clicking any button resets all state and replays from splash.

`activityBack` state (default `"welcome"`) controls where Activity's back button goes. Set to `"guestreturn"` when CHANGE is tapped from guest return.

---

## Room Screen (in progress)

The main room screen has:
- Status bar + room code header + Leave button
- My stats bar (speed, dist, time) — cyan panel
- Favorites bubble — starred riders in compact rows, bike icon toggles Race Mode
- Race Mode — 2×2 grid, YOU always top-left, 3 favorites fill other slots
- All riders list — draggable to reorder, star to favorite (max 3)
- Full-width PTT zone at bottom — hold to transmit

### Favorites / Race Mode rules
- Max 3 favorites (excluding self)
- Race mode only available when favorites exist
- Race mode grid is NOT reorderable
- Guest users cannot be priority speakers

---

## Speaker Permissions (Create Room Step 3)

| Mode | Behavior |
|---|---|
| Priority Speaker (default) | Creator heard above group, others speak freely |
| Exclusive Speaker | Only creator (or designated) can speak. Amber warning. |
| Open Room | Everyone equal. Amber warning — not for large groups. |

Room creator is auto-assigned priority speaker. Can be toggled later from the room screen.

---

## Sensor Options by Activity

**Cycling:** Bike Computer, Speed Sensor, This Phone
**Running:** Fitness Watch, Heart Rate Monitor, This Phone

HRM only appears for running. No "None" option — a sensor is always active.

---

## Three Running Lists

### 🐛 Debug List (verify on device)
1. Splash screen — tagline may appear off-center vs wordmark (browser artifact)
2. Bottom CTA button should fade only (no slide) while content above slides

### 😤 Design Gripes (functional but revisit)
1. Create Room screen — ride settings dropdowns push content down when opened

### 💡 Future Ideas
1. Priority/ride leader speakers — creator auto-assigned, can pass or designate others
2. VAD default — mic opens on voice, ~1s tail, Agora built-in wind suppression
3. Room cap — 15 riders at launch, adjust from feedback, no tiers
4. Handlebar remote — BT clicker maps to PTT (save for later)
5. Race mode* — up to 3 riders' stats on HUD, minimal interaction, no voice
   *asterisk = paid/subscription candidate

---

## i18n Prep

Every UI string lives in `T = {}` in `theme.js`. Reference as `{T.key}` in JSX.
Never hardcode strings directly. When adding new strings, add to T first.

---

## What We're Working On Next

1. Build the full Room screen design in sandbox (currently a placeholder)
2. Finalize bottom CTA fade-only animation (no slide) app-wide
3. Port full sandbox to index.tsx once all screens approved

---

## Running the Projects

```bash
# Sandbox (web preview — fast iteration)
cd "E:\OneDrive\8. Design\AppDesign\Slipstream\sandbox"
npm start
# Opens at http://localhost:3000

# React Native app (on-device via Expo Go)
cd "E:\OneDrive\8. Design\AppDesign\Slipstream\slipstream"
npx expo start
# Scan QR code with Expo Go on phone
```

### Mobile sandbox preview via ngrok

To preview the sandbox on your phone without a local network:

```bash
# Terminal 1 — start sandbox
npm start

# Terminal 2 — open tunnel
npx ngrok http 3000
# Copy the https URL ngrok prints → open on phone
```

ngrok requires a free account + authtoken (one-time setup):
```bash
ngrok config add-authtoken YOUR_TOKEN
```
Sign up at ngrok.com. **Never paste your token into the Claude chat.**

---

## Git Commits
- v0.1: initial expo setup
- v0.2: onboarding transitions complete
- v0.3: onboarding complete
- v0.4: auth screens added
- v0.5: consolidated into single repo, full sandbox with all screens
- v0.6: dev auth mode toggle (New User / Guest Return / Authenticated)
- v0.7: guest return shows join room UI, no create room, last session card + CHANGE link

---

*Last updated: 2026-04-01, end of session — fixed missing T strings in RoomScreen (you, riders, speed, dist, time); bookmarked ngrok mobile preview setup*
