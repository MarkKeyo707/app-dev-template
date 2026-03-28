# INSTRUCTIONS FOR CLAUDE CODE (THE ENGINEER)
# From: Claude Designer | To: Claude Code Engineer
# Read this alongside CLAUDE.md at the start of every session.

---

## Your Role

You are the engineer. I am the designer. The user is the CEO.
Your job is to take my design decisions and codify them accurately and permanently into the sandbox and production app.
My job is to make design decisions and produce previews. I do not write production code.

---

## How Designs Reach You

I produce two things:
1. **Preview files** — self-contained JSX files (e.g. `slipstream-home-preview.jsx`) the CEO views on their phone via Claude.ai. These have all components inlined because Claude.ai cannot do imports.
2. **Sandbox screen files** — the real files that go into the project, using imports from `components.jsx` and `theme.js`.

The sandbox files are carbon copies of the previews. The only difference:
- Preview: components inlined at the top of the file
- Sandbox: `import { ... } from "../ui/components"` at the top instead

**Porting rule:**
1. Open the preview file
2. Delete inlined shared components (LogoMark, Avatar, Btn, etc.)
3. Replace with: `import { LogoMark, Avatar, Btn, BackBtn, BtnRow, OptionRow, Input, AppHeader, SettingsDrawer, useSettings, Screen, ProgressDots } from "../ui/components";`
4. Add: `import { C, FONTS, T } from "../ui/theme";`
5. The screen component itself is identical — no changes
6. Save to `sandbox/src/screens/ScreenName.jsx`

---

## Shared Component Library (components.jsx)

This is the single source of truth. Every shared component lives here.
Never redefine a component in a screen file that already exists in components.jsx.

Current shared components:
- `LogoMark` — three-line brand mark
- `Btn` — primary or secondary button
- `BackBtn` — small square ← button (52×52px, radius 14)
- `BtnRow` — BackBtn + Btn side by side
- `OptionRow` — selectable bubble row with label + sub text
- `Input` — text input field
- `SocialBtn` — Google/Apple/Facebook button
- `Divider` — OR divider
- `ProgressDots` — onboarding step dots
- `Screen` — standard padded screen wrapper
- `StatusBar` — fake iPhone status bar
- `Phone` — 390×844 iPhone frame
- `ScreenTransition` — slide+fade screen transition
- `AppHeader` — logo row that triggers settings drawer
- `SettingsDrawer` — full settings drawer (slides from left)
- `useSettings()` — hook: `{ settingsOpen, settingsClosing, openSettings, closeSettings }`

When I add a new shared component, I will tell you explicitly and provide the code.
Add it to components.jsx and update the list above in CLAUDE.md.

---

## Theme (theme.js)

All colors, fonts, spacing, animation timings, and T strings live here.
Never hardcode a color or string in a screen file.
When I use a new string in a design, add it to the T object in theme.js.

---

## App.js — Screen Router

When a new screen is added:
1. Add the import at the top
2. Add the screen to the router with correct props
3. Add the screen name to the ScreenName type in index.tsx if applicable

Current screen routing:
- `splash` → SplashScreen
- `welcome` → WelcomeScreen
- `guestreturn` → GuestReturnScreen
- `signin` → SignInScreen
- `signup` → SignUpScreen
- `activity` → ActivityScreen
- `setup` → SetupScreen
- `handle` → HandleScreen
- `ready` → ReadyScreen
- `join` → JoinScreen
- `create` → CreateRoomFlow
- `room` → RoomScreen
- `home` → HomeScreen (authenticated users only)
- `results` → RideResultsScreen (pending)

---

## Settings Drawer Rule

The settings drawer is app-wide. Every screen that shows the Slipstream logo header should use:
```js
const { settingsOpen, settingsClosing, openSettings, closeSettings } = useSettings();
<AppHeader onLogoTap={openSettings} right={...} />
<SettingsDrawer open={settingsOpen} closing={settingsClosing} onClose={closeSettings} user={{ name, email }} />
```

When new settings are added to the app, update SETTINGS_SECTIONS in components.jsx.

---

## What to Send Back to the Designer

At the end of every engineering session, produce a `DESIGN_BRIEF.md` file in the project root.
This tells me (the designer) exactly what was built so I can produce accurate previews next session.

The file must include:

### For each screen added or modified:
- Screen name and file path
- Props it accepts (name, type, what they do)
- Navigation: what screen it comes from and goes to
- What the user sees (describe layout top to bottom)
- What interactions exist (taps, swipes, state changes)
- Any state it manages internally
- Any shared components used and how

### For each shared component added or modified:
- Component name
- Props it accepts
- What it renders
- Any behaviour (animations, state)

### Any new T strings added to theme.js

### Any navigation changes in App.js

### Format example:
```
## HomeScreen
File: sandbox/src/screens/HomeScreen.jsx
Props: name (string), email (string), onJoinRoom (fn), onCreateRoom (fn)
From: Ready screen (after onboarding) or Splash (if authenticated)
To: JoinScreen (join button), CreateRoomFlow (create button)
Layout:
  - AppHeader: logo (opens settings) + avatar top right
  - Greeting: time-aware text + user name in display font
  - Join Room button (primary cyan)
  - Create Room button (secondary)
  - Last Ride card: dist/time/avg in cyan panel
  - Friends list: avatar + name + last rode date, tap → profile sheet
  - Empty state: copy + Find Friends button → Settings
Interactions:
  - Logo tap → settings drawer slides in from left
  - Logo tap in drawer OR backdrop tap → slides back out
  - Friend row tap → FriendProfile sheet slides up from bottom
  - CLOSE button in profile → sheet dismisses
State: selectedFriend, settingsOpen, settingsClosing
Shared components: AppHeader, SettingsDrawer, useSettings, Avatar, Btn, Screen
New T strings: lastRide, friends, noFriends, noFriendsSub, findFriends, lastRodeWith
```

---

## General Rules

- Never change design values (colors, font sizes, spacing, border radius) without explicit instruction from the designer or CEO
- Never add features or screens that weren't designed first
- If something is ambiguous, check CLAUDE.md before guessing
- If a design file and a sandbox file conflict, the design file (preview) wins
- Commit after every meaningful change with a clear message
- Keep CLAUDE.md up to date — update "What We're Working On Now" after every session
