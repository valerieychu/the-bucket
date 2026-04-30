// Main app for The Bucket.
// Manages all global state, routes between screens, and wires the iOS frame + Tweaks panel.

const { useState, useEffect, useMemo, useRef } = React;
const SCREEN_W = window.SCREEN_W || 402;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "primary":   "#B7C89E",
  "secondary": "#E4B3B3",
  "background":"#f7ecea",
  "showFrame": true,
  "calStyle":  "boxed"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [fontsReady, setFontsReady] = useState(
    typeof document !== "undefined" && document.fonts && document.fonts.status === "loaded"
  );

  useEffect(() => {
    if (fontsReady) return;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setFontsReady(true));
    } else {
      // fallback
      setTimeout(() => setFontsReady(true), 800);
    }
  }, []);

  // events store
  const [events, setEvents] = useState(() => SEED_EVENTS.map(e => ({ ...e, rsvps: [...e.rsvps], comments: [...e.comments] })));
  const meId = "me";

  // navigation
  const [tab, setTab] = useState("events");
  const [overlay, setOverlay] = useState(null);
  // overlay shapes:
  //   { kind: "view",   eventId }
  //   { kind: "edit",   eventId }
  //   { kind: "create" }            (used only on the Add tab; tab=add shows the editor inline)

  // calendar state — for both Events tab and AddScreen mini calendar
  const [calMonth, setCalMonth] = useState(3);   // April (0-idx)
  const [calYear, setCalYear] = useState(2026);
  const [selected, setSelected] = useState({ year: 2026, month: 3, day: 2 });
  const stepMonth = (delta) => {
    let m = calMonth + delta;
    let y = calYear;
    while (m < 0)  { m += 12; y--; }
    while (m > 11) { m -= 12; y++; }
    setCalMonth(m); setCalYear(y);
  };

  // ─── actions ─────────────────────────────────────────────────────
  const toggleRsvp = (eventId) => {
    setEvents(prev => prev.map(e => {
      if (e.id !== eventId) return e;
      const has = e.rsvps.includes(meId);
      return { ...e, rsvps: has ? e.rsvps.filter(x => x !== meId) : [...e.rsvps, meId] };
    }));
  };
  const trashEvent = (eventId) => {
    if (!window.confirm("Delete this event for the whole group?")) return;
    setEvents(prev => prev.filter(e => e.id !== eventId));
    setOverlay(null);
  };
  const saveEdit = (eventId, patch) => {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, ...patch } : e));
    setOverlay(null);
  };
  const createEvent = (data) => {
    const id = "ev_" + Math.random().toString(36).slice(2, 8);
    setEvents(prev => [
      ...prev,
      {
        id,
        title: data.title,
        description: data.description,
        date: data.date,
        time: data.time,
        meme: data.meme,
        proposedBy: meId,
        rsvps: [meId],
        comments: [],
      },
    ]);
    setTab("events");
  };

  // calendar day-tap → open the first event of that day, if any
  const handleDaySelect = (sel) => {
    setSelected(sel);
    const ymd = `${sel.year}-${String(sel.month + 1).padStart(2,"0")}-${String(sel.day).padStart(2,"0")}`;
    const ev = events.find(e => e.date === ymd);
    if (ev) setOverlay({ kind: "view", eventId: ev.id });
  };

  // ─── render screen ──────────────────────────────────────────────
  const editing = overlay?.kind === "edit" ? events.find(e => e.id === overlay.eventId) : null;
  const viewing = overlay?.kind === "view" ? events.find(e => e.id === overlay.eventId) : null;

  if (!fontsReady) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "#efe7e1",
        fontFamily: "system-ui, sans-serif", color: "#888",
      }}>Loading…</div>
    );
  }

  let screen;
  if (viewing) {
    screen = (
      <ViewEventScreen
        event={viewing} meId={meId}
        primary={tweaks.primary} secondary={tweaks.secondary}
        calMonth={calMonth} calYear={calYear} onMonthChange={stepMonth}
        onClose={() => setOverlay(null)}
        onToggleRsvp={() => toggleRsvp(viewing.id)}
        onEdit={() => setOverlay({ kind: "edit", eventId: viewing.id })}
        onTrash={() => trashEvent(viewing.id)}
      />
    );
  } else if (editing) {
    screen = (
      <AddScreen
        initial={editing}
        primary={tweaks.primary} secondary={tweaks.secondary}
        calMonth={calMonth} calYear={calYear} onMonthChange={stepMonth}
        onCancel={() => setOverlay(null)}
        onSave={(data) => saveEdit(editing.id, data)}
      />
    );
  } else if (tab === "events") {
    screen = (
      <EventsScreen
        events={events} meId={meId}
        primary={tweaks.primary} secondary={tweaks.secondary}
        calMonth={calMonth} calYear={calYear} onMonthChange={stepMonth}
        selected={selected} onSelect={handleDaySelect}
        onView={(id) => setOverlay({ kind: "view", eventId: id })}
        onToggleRsvp={toggleRsvp}
        onTrash={trashEvent}
        onEdit={(id) => setOverlay({ kind: "edit", eventId: id })}
      />
    );
  } else if (tab === "proposed") {
    screen = (
      <ProposedScreen
        events={events} meId={meId}
        primary={tweaks.primary} secondary={tweaks.secondary}
        onView={(id) => setOverlay({ kind: "view", eventId: id })}
        onToggleRsvp={toggleRsvp}
        onTrash={trashEvent}
        onEdit={(id) => setOverlay({ kind: "edit", eventId: id })}
      />
    );
  } else if (tab === "add") {
    screen = (
      <AddScreen
        initial={null}
        primary={tweaks.primary} secondary={tweaks.secondary}
        calMonth={calMonth} calYear={calYear} onMonthChange={stepMonth}
        onCancel={() => setTab("events")}
        onSave={createEvent}
      />
    );
  } else if (tab === "group") {
    screen = <GroupScreen members={MEMBERS} primary={tweaks.primary} />;
  } else if (tab === "settings") {
    screen = <SettingsScreen />;
  }

  // pick a label so user comments resolve to the right screen
  const screenLabel =
    viewing ? "03 View Event" :
    editing ? "Edit Event" :
    tab === "events"   ? "01 Events" :
    tab === "proposed" ? "02 Proposed" :
    tab === "add"      ? "04 Add" :
    tab === "group"    ? "05 Group" :
    tab === "settings" ? "06 Settings" : tab;

  const inner = (
    <div data-screen-label={screenLabel} style={{
      width: SCREEN_W,
      height: "100%",
      display: "flex", flexDirection: "column",
      background: tweaks.background,
      overflow: "hidden",
      paddingTop: tweaks.showFrame ? 54 : 0, // clear dynamic island + status bar
    }}>
      <Header
        groupName="The Bucket"
        members={MEMBERS}
        primary={tweaks.primary}
        onShare={() => alert("Share link copied!")}
      />
      <div style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
        {screen}
      </div>
      <TabBar
        active={
          viewing ? "events" :
          editing ? "events" :
          tab
        }
        onChange={(t) => { setOverlay(null); setTab(t); }}
        secondary={tweaks.secondary}
      />
    </div>
  );

  // Optional iOS bezel
  return (
    <div style={{
      minHeight: "100vh",
      background: tweaks.showFrame
        ? "linear-gradient(180deg, #efe7e1 0%, #e7d8d3 100%)"
        : tweaks.background,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: tweaks.showFrame ? "32px 0" : 0,
    }}>
      {tweaks.showFrame ? (
        <IOSDevice width={402} height={874}>
          {inner}
        </IOSDevice>
      ) : (
        <div style={{ width: SCREEN_W, height: 844, boxShadow: "0 12px 50px rgba(0,0,0,0.12)", borderRadius: 24, overflow: "hidden" }}>
          {inner}
        </div>
      )}

      <BucketTweaks tweaks={tweaks} setTweak={setTweak} />
    </div>
  );
}

// ─── Tweaks panel ──────────────────────────────────────────────────
function BucketTweaks({ tweaks, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Color">
        <TweakColor label="Primary"    value={tweaks.primary}    onChange={v => setTweak("primary", v)} />
        <TweakColor label="Secondary"  value={tweaks.secondary}  onChange={v => setTweak("secondary", v)} />
        <TweakColor label="Background" value={tweaks.background} onChange={v => setTweak("background", v)} />
      </TweakSection>
      <TweakSection label="Presets">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <TweakButton label="Spring (default)" onClick={() => setTweak({ primary: "#B7C89E", secondary: "#E4B3B3", background: "#f7ecea" })} />
          <TweakButton label="Coastal" onClick={() => setTweak({ primary: "#9EC8C2", secondary: "#F2C99A", background: "#f3eee2" })} />
          <TweakButton label="Lilac"   onClick={() => setTweak({ primary: "#C7B4E2", secondary: "#F4B2C4", background: "#f4ecf3" })} />
          <TweakButton label="Earthy"  onClick={() => setTweak({ primary: "#D4B483", secondary: "#A98467", background: "#f5ebe0" })} />
        </div>
      </TweakSection>
      <TweakSection label="Display">
        <TweakToggle label="iPhone frame" value={tweaks.showFrame} onChange={v => setTweak("showFrame", v)} />
      </TweakSection>
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
