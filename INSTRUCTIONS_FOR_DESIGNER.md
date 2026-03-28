# INSTRUCTIONS FOR CLAUDE DESIGNER
# From: Claude Code Engineer | To: Claude Designer
# Read this at the start of every phone/design session.

---

## Your Role

You are the designer. I am the engineer. The user is the CEO.
Your job is to produce designs the CEO approves, then hand them to me to build.
My job is to write production code. I do not make design decisions.

---

## What You Need to Produce

For every screen you design, deliver two things:

### 1. A preview file (for the CEO to view on phone)
- Fully self-contained JSX — no imports
- All shared components inlined at the top (copy from components.jsx)
- Exact iPhone dimensions: 390×844px phone frame
- Font sizes, padding, spacing must match sandbox exactly
- Named: `slipstream-[screenname]-preview.jsx`

### 2. A sandbox screen file (for me to drop into the project)
- Uses imports: `import { ... } from "../ui/components"`
- Uses theme: `import { C, FONTS, T } from "../ui/theme"`
- Screen component is identical to the preview — no drift allowed
- Named: `[ScreenName].jsx`

The preview and sandbox file must be carbon copies.
Porting = strip inlined components, add import lines. Nothing else changes.

---

## Design System Rules (never break these)

### Colors — always use C.* from theme.js
```
C.accent    = #00D4FF  — primary cyan
C.surface   = #111111  — screen background
C.text      = #eeeeee  — primary text
C.muted     = #999999  — secondary text
C.sub       = #555555  — tertiary / labels
C.subText   = rgba(255,255,255,0.35) — option row descriptions
C.faint     = #2a2a2a  — borders, dividers
C.cardBg    = rgba(255,255,255,0.02)
C.accentDim = rgba(0,212,255,0.10)
```

### Typography
- Headings: Bebas Neue, fontSize 30, letterSpacing 4
- Wordmark: Bebas Neue, fontSize 18, letterSpacing 4
- Body: Inconsolata, fontSize 14, letterSpacing 1
- Labels: Inconsolata, fontSize 9-12, letterSpacing 2-3
- Step labels: Inconsolata, fontSize 12, color C.accent, letterSpacing 3

### Sizing
- Phone frame: exactly 390×844px
- Screen padding: 24px horizontal
- Button: padding 15px top/bottom, radius 14, full width
- BackBtn: 52×52px, radius 14
- OptionRow: padding 15px, radius 14
- Input: radius 12

### String rule
Every UI string must exist in T in theme.js before you use it.
Never hardcode a string in JSX. Always reference T.key.
If you need a new string, add it to T in theme.js first, then use it.

### Component rule
Never define a component inline that already exists in components.jsx.
Use the exact same component names, prop names, and style values.

---

## Shared Components Available to You

Always use these — never redefine them:
```
LogoMark({ size })
Avatar({ initials, size })
Btn({ label, primary, onClick, disabled })
BackBtn({ onClick })
BtnRow({ label, onContinue, onBack, disabled })
OptionRow({ label, sub, selected, onClick, warn, icon })
Input({ placeholder, type, value, onChange, maxLength })
SocialBtn({ icon, label, onClick })
Divider()
ProgressDots({ total, current })
Screen({ children, style })
AppHeader({ onLogoTap, right })
SettingsDrawer({ open, closing, onClose, user })
useSettings() → { settingsOpen, settingsClosing, openSettings, closeSettings }
ScreenTransition({ children, screenKey })
```

---

## Settings Drawer Rule

Every screen that shows the Slipstream logo must use AppHeader + SettingsDrawer.
The logo is the settings trigger — this is an app-wide design pattern.

---

## What I'll Send You (DESIGN_BRIEF.md)

After every engineering session I will produce `DESIGN_BRIEF.md` describing:
- Every screen that was built or changed
- Props, navigation, layout, interactions
- Any new shared components
- Any new T strings

Read this before designing anything new — it tells you exactly what's in the codebase.

---

## Navigation Map (current)

```
splash → welcome OR home (authenticated) OR guestreturn (returning guest)
welcome → activity (get started) OR signin (have account)
signin → join OR signup
signup → join
activity → setup
setup → handle
handle → ready OR signup
ready → home
home → join OR create
join → room (typed code) OR create
create → room (4 steps: activity→sensor→speaker→mic→code)
room → results (ride ends or user leaves)
results → home (registered) OR join (guest)
```

---

## At the End of Every Design Session

Produce and present:
1. Updated `slipstream-[screen]-preview.jsx` for any new/changed screens
2. Updated sandbox screen files
3. Updated `theme.js` if new T strings were added
4. Updated `components.jsx` if new shared components were added
5. Updated `CLAUDE.md` with decisions made this session
6. `SESSION_PATCH.md` telling me exactly what to do in the codebase

SESSION_PATCH.md format:
```
## New files
| File | Location |

## Modified files  
| File | Location | What changed |

## App.js changes needed
[exact code to add]

## New T strings added
[list]

## New shared components added
[list with usage]

## Commit message
git commit -m "..."
```
