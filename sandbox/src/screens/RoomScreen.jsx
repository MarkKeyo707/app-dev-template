import { useState, useRef, useEffect } from "react";
import { C, FONTS, T } from "../ui/theme";

const MOCK_RIDERS = [
  { id: 1, name: "Mark",   initials: "M", speed: 18.4, dist: 12.3, speaking: true,  favorite: true,  isMe: true  },
  { id: 2, name: "Sarah",  initials: "S", speed: 17.1, dist: 12.1, speaking: false, favorite: true,  isMe: false },
  { id: 3, name: "Jordan", initials: "J", speed: 16.8, dist: 11.9, speaking: false, favorite: true,  isMe: false },
  { id: 4, name: "Chris",  initials: "C", speed: 15.2, dist: 11.4, speaking: false, favorite: false, isMe: false },
  { id: 5, name: "Taylor", initials: "T", speed: 14.9, dist: 11.0, speaking: false, favorite: false, isMe: false },
  { id: 6, name: "Devon",  initials: "D", speed: 13.8, dist: 10.6, speaking: false, favorite: false, isMe: false },
];

function WaveformIcon({ active }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2, height: 14 }}>
      {[0.4, 0.7, 1, 0.7, 0.4].map((h, i) => (
        <div key={i} style={{
          width: 2, borderRadius: 1,
          height: active ? `${h * 12}px` : "3px",
          background: active ? C.accent : C.faint,
          transition: `height ${0.15 + i * 0.05}s ease`,
          animation: active ? `wave ${0.5 + i * 0.1}s ease infinite alternate` : "none",
        }} />
      ))}
    </div>
  );
}

function Avatar({ initials, speaking, size = 38, isMe }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", flexShrink: 0,
      background: isMe ? "rgba(0,212,255,0.15)" : speaking ? C.accentDim : "rgba(255,255,255,0.06)",
      border: `2px solid ${isMe ? C.accent : speaking ? C.accent : C.faint}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: FONTS.mono, fontSize: size * 0.32,
      fontWeight: 700, color: isMe ? C.accent : speaking ? C.accent : C.muted,
      boxShadow: (speaking || isMe) ? `0 0 10px ${C.accentGlow}` : "none",
      transition: "all 0.2s ease",
    }}>{initials}</div>
  );
}

function RaceCard({ rider, isMe }) {
  return (
    <div style={{
      flex: 1, padding: "10px", borderRadius: 12,
      border: `1px solid ${isMe ? C.accent : rider?.speaking ? "rgba(0,212,255,0.3)" : C.faint}`,
      background: isMe ? "rgba(0,212,255,0.12)" : rider?.speaking ? C.accentDim : C.cardBg,
      boxShadow: isMe ? `0 0 16px ${C.accentGlow}` : "none",
      display: "flex", flexDirection: "column", gap: 7, minHeight: 86,
    }}>
      {rider ? (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Avatar initials={rider.initials} speaking={rider.speaking} size={26} isMe={isMe} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 10, fontWeight: 600, color: isMe ? C.accent : C.text, letterSpacing: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {isMe ? T.you : rider.name}
              </div>
              <WaveformIcon active={rider.speaking} />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: C.text, lineHeight: 1 }}>{rider.speed}</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.sub, letterSpacing: 1 }}>MPH</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 600, color: C.muted, lineHeight: 1 }}>{rider.dist}</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.sub, letterSpacing: 1 }}>MI</span>
            </div>
          </div>
        </>
      ) : (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 9, color: C.sub, letterSpacing: 2, textAlign: "center" }}>EMPTY<br/>SLOT</div>
        </div>
      )}
    </div>
  );
}

function FavoritesBubble({ favorites, me, raceMode, onRaceMode }) {
  const favRiders = favorites.filter(r => !r.isMe).slice(0, 3);
  const hasFavs   = favRiders.length > 0;
  const grid      = [me, favRiders[0] || null, favRiders[1] || null, favRiders[2] || null];

  return (
    <div style={{
      margin: "0 16px 10px", borderRadius: 16,
      border: `1px solid ${raceMode ? C.accent : "rgba(0,212,255,0.2)"}`,
      background: raceMode ? "rgba(0,212,255,0.05)" : "rgba(0,212,255,0.03)",
      boxShadow: raceMode ? `0 0 24px rgba(0,212,255,0.12)` : "none",
      transition: "all 0.3s ease", flexShrink: 0, overflow: "hidden",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill={C.accent}>
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
          </svg>
          <span style={{ fontFamily: FONTS.mono, fontSize: 9, color: C.accent, letterSpacing: 3 }}>
            {T.favorites} {hasFavs ? `· ${favRiders.length}/3` : `· ${T.starRidersBelow}`}
          </span>
        </div>
        <button onClick={onRaceMode} style={{
          background: raceMode ? C.accent : "transparent",
          border: `1px solid ${raceMode ? C.accent : C.faint}`,
          borderRadius: 8, padding: "4px 8px", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 5, transition: "all 0.2s ease",
        }}>
          <svg width="16" height="11" viewBox="0 0 40 26" fill="none" stroke={raceMode ? "#0a0a0a" : C.sub} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="7" cy="19" r="6"/>
            <circle cx="33" cy="19" r="6"/>
            <path d="M7 19 L16 6 L24 6 L33 19"/>
            <path d="M16 6 L20 19"/>
            <path d="M24 6 L27 10 L20 13"/>
          </svg>
          {raceMode && <span style={{ fontFamily: FONTS.mono, fontSize: 9, color: "#0a0a0a", letterSpacing: 1, fontWeight: 700 }}>{T.race}</span>}
        </button>
      </div>

      {raceMode ? (
        <div style={{ padding: "0 10px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", gap: 6 }}>
            <RaceCard rider={grid[0]} isMe={true} />
            <RaceCard rider={grid[1]} isMe={false} />
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <RaceCard rider={grid[2]} isMe={false} />
            <RaceCard rider={grid[3]} isMe={false} />
          </div>
        </div>
      ) : (
        <div style={{ padding: "0 10px 10px", display: "flex", flexDirection: "column", gap: 6 }}>
          {hasFavs ? favRiders.map(rider => (
            <div key={rider.id} style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "8px 10px", borderRadius: 10,
              border: `1px solid ${rider.speaking ? "rgba(0,212,255,0.3)" : C.faint}`,
              background: rider.speaking ? C.accentDim : C.cardBg,
            }}>
              <Avatar initials={rider.initials} speaking={rider.speaking} size={28} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 600, color: rider.speaking ? C.accent : C.text, letterSpacing: 1 }}>{rider.name}</span>
                  <WaveformIcon active={rider.speaking} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, color: C.text }}>{rider.speed}</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.sub }}>MPH</span>
                </div>
                <div style={{ width: 1, height: 8, background: C.faint }} />
                <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, color: C.text }}>{rider.dist}</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.sub }}>MI</span>
                </div>
              </div>
            </div>
          )) : (
            <div style={{ padding: "8px 10px", textAlign: "center", fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 1, lineHeight: 1.6 }}>
              Star up to 3 riders below to add them here
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RiderRow({ rider, onFavorite, favCount, dragIndex, index, onDragStart, onDragEnter, onDragEnd }) {
  const canFav = rider.favorite || favCount < 3;
  return (
    <div
      draggable
      onDragStart={() => onDragStart(index)}
      onDragEnter={() => onDragEnter(index)}
      onDragEnd={onDragEnd}
      onDragOver={e => e.preventDefault()}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "11px 14px", borderRadius: 14,
        border: `1px solid ${rider.speaking ? "rgba(0,212,255,0.3)" : C.faint}`,
        background: rider.speaking ? C.accentDim : C.cardBg,
        boxShadow: rider.speaking ? `0 0 14px ${C.accentGlow}` : "none",
        opacity: dragIndex === index ? 0.4 : 1,
        transition: "opacity 0.15s, border-color 0.2s",
        cursor: "grab", userSelect: "none",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 3, opacity: 0.3, flexShrink: 0 }}>
        {[0,1,2].map(i => <div key={i} style={{ width: 14, height: 1.5, borderRadius: 1, background: C.muted }} />)}
      </div>
      <Avatar initials={rider.initials} speaking={rider.speaking} size={36} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, color: rider.speaking ? C.accent : C.text, letterSpacing: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {rider.name}
          </span>
          <WaveformIcon active={rider.speaking} />
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", paddingRight: 12 }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.sub, letterSpacing: 2, marginBottom: 1 }}>MPH</span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: C.text, lineHeight: 1 }}>{rider.speed}</span>
          </div>
          <div style={{ width: 1, height: 32, background: C.faint, flexShrink: 0 }} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", paddingLeft: 12 }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.sub, letterSpacing: 2, marginBottom: 1 }}>MI</span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: C.text, lineHeight: 1 }}>{rider.dist}</span>
          </div>
        </div>
      </div>
      <button onClick={() => canFav && onFavorite(rider.id)} style={{ background: "none", border: "none", cursor: canFav ? "pointer" : "default", padding: 4, flexShrink: 0 }}>
        <svg width="16" height="16" viewBox="0 0 24 24"
          fill={rider.favorite ? C.accent : "none"}
          stroke={rider.favorite ? C.accent : canFav ? C.sub : C.faint}
          strokeWidth="2"
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      </button>
    </div>
  );
}

export default function RoomScreen({ code, name, onLeave }) {
  const [riders,    setRiders]    = useState(MOCK_RIDERS);
  const [raceMode,  setRaceMode]  = useState(false);
  const [ptt,       setPtt]       = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const dragItem     = useRef(null);
  const dragOverItem = useRef(null);

  useEffect(() => {
    const t = setInterval(() => {
      setRiders(prev => prev.map(r => ({
        ...r,
        speed: parseFloat((r.speed + (Math.random() - 0.48) * 0.2).toFixed(1)),
        dist:  parseFloat((r.dist + 0.01).toFixed(2)),
      })));
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const favCount  = riders.filter(r => r.favorite && !r.isMe).length;
  const favorites = riders.filter(r => r.favorite);
  const me        = riders.find(r => r.isMe);

  const toggleFavorite = (id) => setRiders(prev => prev.map(r => r.id === id ? { ...r, favorite: !r.favorite } : r));
  const handleDragStart = (i) => { dragItem.current = i; setDragIndex(i); };
  const handleDragEnter = (i) => { dragOverItem.current = i; };
  const handleDragEnd   = () => {
    const from = dragItem.current;
    const to   = dragOverItem.current;
    if (from !== null && to !== null && from !== to) {
      const updated = [...riders];
      const [moved] = updated.splice(from, 1);
      updated.splice(to, 0, moved);
      setRiders(updated);
    }
    dragItem.current = null; dragOverItem.current = null; setDragIndex(null);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "12px 22px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.sub, letterSpacing: 3, marginBottom: 2 }}>ROOM · {code || "A3X9K"}</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 4, color: C.text }}>MORNING RIDE</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.accent, letterSpacing: 1 }}>{riders.length} {T.riders}</div>
          <button onClick={onLeave} style={{ background: "none", border: `1px solid ${C.faint}`, borderRadius: 8, padding: "5px 10px", cursor: "pointer", fontFamily: FONTS.mono, fontSize: 10, color: C.muted, letterSpacing: 2 }}>{T.leave}</button>
        </div>
      </div>

      {/* My stats bar */}
      <div style={{ margin: "0 16px 10px", padding: "10px 16px", borderRadius: 14, background: C.accentDim, border: `1px solid rgba(0,212,255,0.2)`, display: "flex", justifyContent: "space-around", flexShrink: 0 }}>
        {[
          { label: T.speed, value: me?.speed, unit: "mph" },
          { label: T.dist,  value: me?.dist,  unit: "mi"  },
          { label: T.time,  value: "00:42",   unit: ""    },
        ].map(({ label, value, unit }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 9, color: C.sub, letterSpacing: 3, marginBottom: 2 }}>{label}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: C.accent, lineHeight: 1 }}>
              {value}<span style={{ fontSize: 10, color: C.muted, marginLeft: 2 }}>{unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Favorites bubble */}
      <FavoritesBubble favorites={favorites} me={me} raceMode={raceMode} onRaceMode={() => setRaceMode(r => !r)} />

      {/* Rider list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px", display: "flex", flexDirection: "column", gap: 7 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 9, color: C.sub, letterSpacing: 3, marginBottom: 2 }}>
          {T.allRiders} · {T.dragToReorder} · {T.starToFavorite}{favCount >= 3 ? ` · ${T.maxThree}` : ""}
        </div>
        {riders.filter(r => !r.isMe).map((rider, i) => (
          <RiderRow
            key={rider.id}
            rider={rider} index={i} dragIndex={dragIndex} favCount={favCount}
            onFavorite={toggleFavorite}
            onDragStart={handleDragStart}
            onDragEnter={handleDragEnter}
            onDragEnd={handleDragEnd}
          />
        ))}
      </div>

      {/* PTT — full width zone */}
      <button
        onMouseDown={() => setPtt(true)} onMouseUp={() => setPtt(false)}
        onTouchStart={() => setPtt(true)} onTouchEnd={() => setPtt(false)}
        style={{
          width: "100%", padding: "18px 0 28px",
          background: ptt ? C.accent : "rgba(0,212,255,0.06)",
          border: "none",
          borderTop: `1px solid ${ptt ? C.accent : "rgba(0,212,255,0.15)"}`,
          cursor: "pointer", flexShrink: 0,
          display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
          boxShadow: ptt ? `0 -8px 40px rgba(0,212,255,0.25)` : "none",
          transition: "all 0.1s ease",
        }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={ptt ? "#0a0a0a" : C.accent} strokeWidth="2" strokeLinecap="round">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          <line x1="12" y1="19" x2="12" y2="23"/>
          <line x1="8"  y1="23" x2="16" y2="23"/>
        </svg>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: ptt ? "#0a0a0a" : C.sub, letterSpacing: 3, transition: "color 0.1s" }}>
          {ptt ? T.transmitting : T.holdToTalk}
        </div>
      </button>
    </div>
  );
}
