// Reusable UI components for The Bucket.
// Icons are inline SVG (Material-style, hand-tuned to match figma weight).
// Exposes: Icons, AvatarStack, MemberAvatar, Calendar, Header, TabBar, EventCard.

// ─── Icons ─────────────────────────────────────────────────────────
const Icons = {
  ThumbsUp: ({ size = 16, color = "currentColor", filled = false }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <path d="M7 10v12" />
      <path d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H7V10l4.34-7.49a1.5 1.5 0 0 1 2.83.88L15 5.88z" />
    </svg>
  ),
  Edit: ({ size = 16, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  ),
  Trash: ({ size = 16, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  Link: ({ size = 18, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  Close: ({ size = 18, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  ),
  ChevronLeft: ({ size = 16, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  ChevronRight: ({ size = 16, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  Group: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block" }}>
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
    </svg>
  ),
  Calendar: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  ProposedDots: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <line x1="3" y1="7" x2="14" y2="7" />
      <line x1="3" y1="17" x2="14" y2="17" />
      <circle cx="18" cy="7" r="2" fill={color} />
      <circle cx="18" cy="17" r="2" fill={color} />
    </svg>
  ),
  Plus: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Account: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block" }}>
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
  ),
  Paperclip: ({ size = 18, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  ),
};

// ─── Avatars ───────────────────────────────────────────────────────
function MemberAvatar({ member, size = 24, ringColor = "#fff" }) {
  const initials = member.name.length <= 2
    ? member.name
    : member.name.split(" ").map(s => s[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: member.color,
      border: `1.5px solid ${ringColor}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Delius, cursive",
      fontSize: size * 0.42,
      color: "#3a352e",
      letterSpacing: 0,
      lineHeight: 1,
      flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

function AvatarStack({ memberIds, size = 24, max = 4, overlap = 8 }) {
  const visible = memberIds.slice(0, max);
  const extra = memberIds.length - visible.length;
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {visible.map((id, i) => (
        <div key={id} style={{ marginLeft: i === 0 ? 0 : -overlap, zIndex: visible.length - i }}>
          <MemberAvatar member={getMember(id)} size={size} />
        </div>
      ))}
      {extra > 0 && (
        <div style={{
          marginLeft: -overlap,
          width: size, height: size, borderRadius: "50%",
          background: "#efe7e1", border: "1.5px solid #fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Delius", fontSize: 10, color: "#5a5048",
        }}>+{extra}</div>
      )}
    </div>
  );
}

// ─── Calendar ──────────────────────────────────────────────────────
// Highlights:
//   - light tint = proposed event on that day
//   - solid primary = accepted (RSVP'd by me) event on that day
//   - selected ring on the day chosen
function Calendar({ events, meId, year, month, selected, onSelect, onMonthChange, primary, secondary, mode = "view", greenForSelected = false }) {
  // month is 0-indexed
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const dayState = {};
  events.forEach(e => {
    const [y, m, d] = e.date.split("-").map(Number);
    if (y === year && m - 1 === month) {
      const accepted = e.rsvps.includes(meId);
      const cur = dayState[d];
      // accepted dominates proposed
      if (cur === "accepted") return;
      dayState[d] = accepted ? "accepted" : "proposed";
    }
  });

  return (
    <div style={{
      borderRadius: 16,
      border: "1px solid rgba(24,33,53,0.25)",
      background: "rgba(255,255,255,0.92)",
      padding: "14px 14px 16px",
    }}>
      {/* month header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <button onClick={() => onMonthChange(-1)} style={navBtn}>
          <Icons.ChevronLeft size={18} color="#778099" />
        </button>
        <div style={{ fontFamily: "EB Garamond, serif", fontWeight: 700, fontSize: 18, letterSpacing: 0.18 }}>
          {MONTH_NAMES[month]} {year}
        </div>
        <button onClick={() => onMonthChange(1)} style={navBtn}>
          <Icons.ChevronRight size={18} color="#778099" />
        </button>
      </div>

      {/* weekday row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 6 }}>
        {WEEKDAYS_SHORT.map(w => (
          <div key={w} style={{ textAlign: "center", fontFamily: "Maitree, serif", fontSize: 11, color: "#9a9a9a", letterSpacing: 0.5 }}>{w}</div>
        ))}
      </div>

      {/* day grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", rowGap: 4 }}>
        {cells.map((d, i) => {
          if (d == null) return <div key={i} />;
          const state = dayState[d];
          const isSelected = selected && selected.year === year && selected.month === month && selected.day === d;

          let bg = "transparent", ring = "transparent", textColor = "#1a1a1a";
          if (state === "accepted") bg = primary;
          else if (state === "proposed") bg = `${primary}55`; // ~33% alpha
          if (isSelected && greenForSelected) {
            bg = primary;
          }
          if (isSelected) ring = "rgba(116,173,255,0.7)";

          return (
            <button
              key={i}
              onClick={() => onSelect && onSelect({ year, month, day: d })}
              style={{
                aspectRatio: "1 / 1",
                border: "none",
                borderRadius: 10,
                background: bg,
                boxShadow: ring !== "transparent" ? `0 0 0 2px ${ring}` : "none",
                fontFamily: "Inter, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 14,
                color: textColor,
                cursor: "pointer",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
                transition: "transform 80ms ease",
              }}
              onMouseDown={e => e.currentTarget.style.transform = "scale(0.94)"}
              onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              {d}
              {state && (
                <span style={{
                  position: "absolute", bottom: 4,
                  width: 5, height: 5, borderRadius: "50%",
                  background: state === "accepted" ? "#222" : "#869e61",
                }} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const navBtn = {
  background: "transparent",
  border: "none",
  width: 28,
  height: 28,
  borderRadius: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  padding: 0,
};

// ─── Header ────────────────────────────────────────────────────────
function Header({ groupName = "The Bucket", members, onShare, primary }) {
  return (
    <div style={{
      position: "relative",
      padding: "16px 20px 14px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottom: "1px solid #1a1a1a",
      background: "#fff",
    }}>
      <div style={{ fontFamily: "Delius, cursive", fontSize: 16, color: "#1a1a1a" }}>{groupName}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <AvatarStack memberIds={members.map(m => m.id)} size={28} max={5} overlap={10} />
        <button onClick={onShare} style={{
          height: 36,
          padding: "0 14px",
          borderRadius: 20,
          background: primary,
          border: `2px solid ${primary}`,
          fontFamily: "Delius, cursive",
          fontSize: 15,
          color: "#1a1a1a",
          display: "flex", alignItems: "center", gap: 6,
          cursor: "pointer",
        }}>
          Share <Icons.Link size={16} />
        </button>
      </div>
    </div>
  );
}

// ─── Tab Bar ───────────────────────────────────────────────────────
function TabBar({ active, onChange, secondary }) {
  const tabs = [
    { id: "group",    label: "Group",    Icon: Icons.Group,         color: "#1a1a1a" },
    { id: "events",   label: "Events",   Icon: Icons.Calendar,      color: "#1a1a1a" },
    { id: "proposed", label: "Proposed", Icon: Icons.ProposedDots,  color: "#1a1a1a" },
    { id: "add",      label: "Add",      Icon: Icons.Plus,          color: "#1a1a1a" },
    { id: "settings", label: "Settings", Icon: Icons.Account,       color: "#1a1a1a" },
  ];
  return (
    <div style={{
      borderTop: "1px solid #1a1a1a",
      background: "#fff",
      padding: "10px 8px 14px",
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: 4,
    }}>
      {tabs.map(t => {
        const isActive = active === t.id;
        const tint = isActive ? secondary : "#1a1a1a";
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            background: "transparent",
            border: "none",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            padding: "4px 2px",
            cursor: "pointer",
            color: tint,
          }}>
            <t.Icon size={22} color={tint} />
            <span style={{ fontFamily: "Maitree, serif", fontSize: 11, color: tint }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

Object.assign(window, { Icons, MemberAvatar, AvatarStack, Calendar, Header, TabBar });
