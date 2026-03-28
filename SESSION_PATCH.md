# SESSION PATCH — Apply with Claude Code then delete this file

## What changed this session

### New files
| File | Location |
|---|---|
| `slipstream-home-preview.jsx` | reference only — do NOT add to sandbox |

### Modified files
| File | Location | What changed |
|---|---|---|
| `HomeScreen.jsx` | `sandbox/src/screens/` | Full rewrite — settings drawer, AppHeader, friend profile, empty state |
| `components.jsx` | `sandbox/src/ui/` | Added: `useSettings()`, `SettingsDrawer`, `AppHeader` |
| `theme.js` | `sandbox/src/ui/` | Added home screen T strings |
| `CLAUDE.md` | project root | Added preview→sandbox porting rule, settings sections |

### App.js changes needed
```js
// Add import
import HomeScreen from "./screens/HomeScreen";

// Authenticated users go to home, not join
// In handleSplashDone:
setScreen(authStatus === "authenticated" ? "home" : "welcome");

// In ReadyScreen onEnter:
<ReadyScreen name={name} onEnter={() => go("home")} />

// Add screen
{screen === "home" && (
  <HomeScreen
    name={displayName}
    email="mark@email.com"
    onJoinRoom={() => go("join")}
    onCreateRoom={() => go("create")}
  />
)}
```

### Key design decisions this session
- Slipstream logo tap → opens settings drawer (app-wide, any screen)
- Settings drawer slides in from left, logo lands in same position as home header
- Tap logo in drawer or dimmed background → slides back out left
- Settings drawer is now a shared component in components.jsx
- AppHeader is now a shared component — use on any screen that needs the logo
- Preview files are carbon copies of sandbox files (inlined vs imported)

## Commit message
```
git add .
git commit -m "home screen + settings drawer + carbon copy preview rule - v0.7"
git push
```
