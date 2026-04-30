// Screens for The Bucket: EventsScreen, ProposedScreen, ViewEventScreen, AddScreen, GroupScreen, SettingsScreen.

const SCREEN_W = 402;
window.SCREEN_W = SCREEN_W;

// ─── Events screen ─────────────────────────────────────────────────
function EventsScreen({ events, meId, primary, secondary, calMonth, calYear, onMonthChange, selected, onSelect, onView, onToggleRsvp, onTrash, onEdit }) {
  const myEvents = events
    .filter(e => e.rsvps.includes(meId))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  return (
    <div style={{ background: "#f7ecea", minHeight: "100%", paddingBottom: 24 }}>
      <div style={{ padding: "20px 20px 0" }}>
        <h1 style={pageTitle}>Events</h1>
      </div>

      <div style={{ padding: "16px 20px 0" }}>
        <Calendar
          events={events}
          meId={meId}
          year={calYear}
          month={calMonth}
          selected={selected}
          onSelect={onSelect}
          onMonthChange={onMonthChange}
          primary={primary}
          secondary={secondary}
        />
      </div>

      <div style={{ padding: "20px 20px 0", display: "flex", flexDirection: "column", gap: 16 }}>
        {myEvents.length === 0 && (
          <div style={emptyStyle}>
            <div style={{ fontFamily: "EB Garamond, serif", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>No events yet</div>
            <div style={{ fontFamily: "Delius, cursive", fontSize: 14, color: "#666" }}>
              RSVP to a proposal in the Proposed tab.
            </div>
          </div>
        )}
        {myEvents.map(e => (
          <EventCard
            key={e.id}
            event={e}
            meId={meId}
            primary={primary}
            secondary={secondary}
            variant="compact"
            onView={() => onView(e.id)}
            onToggleRsvp={() => onToggleRsvp(e.id)}
            onTrash={() => onTrash(e.id)}
            onEdit={() => onEdit(e.id)}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Proposed screen ───────────────────────────────────────────────
function ProposedScreen({ events, meId, primary, secondary, onView, onToggleRsvp, onTrash, onEdit }) {
  const proposed = events
    .filter(e => !e.rsvps.includes(meId))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  return (
    <div style={{ background: "#f7ecea", minHeight: "100%", paddingBottom: 24 }}>
      <div style={{ padding: "20px 20px 0" }}>
        <h1 style={pageTitle}>Proposed</h1>
      </div>
      <div style={{ padding: "20px 20px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        {proposed.length === 0 && (
          <div style={emptyStyle}>
            <div style={{ fontFamily: "EB Garamond, serif", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Nothing proposed</div>
            <div style={{ fontFamily: "Delius, cursive", fontSize: 14, color: "#666" }}>
              Tap <strong>Add</strong> to propose something to the bucket.
            </div>
          </div>
        )}
        {proposed.map(e => (
          <EventCard
            key={e.id}
            event={e}
            meId={meId}
            primary={primary}
            secondary={secondary}
            variant="proposed"
            onView={() => onView(e.id)}
            onToggleRsvp={() => onToggleRsvp(e.id)}
            onTrash={() => onTrash(e.id)}
            onEdit={() => onEdit(e.id)}
          />
        ))}
      </div>
    </div>
  );
}

// ─── View Event (overlay) ──────────────────────────────────────────
function ViewEventScreen({ event, meId, primary, secondary, onClose, onToggleRsvp, onEdit, onTrash, calMonth, calYear, onMonthChange }) {
  if (!event) return null;
  const myRsvp = event.rsvps.includes(meId);
  const dateLabel = formatEventDate(event.date, event.time);

  return (
    <div style={{ background: "#f7ecea", minHeight: "100%", paddingBottom: 24 }}>
      <div style={{ padding: "20px 20px 0" }}>
        <h1 style={pageTitle}>View Event</h1>
      </div>

      <div style={{ position: "relative", padding: "16px 20px 0" }}>
        {/* faded calendar in background, like the figma frame */}
        <div style={{ opacity: 0.32, pointerEvents: "none" }}>
          <Calendar
            events={[event]}
            meId={meId}
            year={calYear}
            month={calMonth}
            selected={null}
            onSelect={() => {}}
            onMonthChange={() => {}}
            primary={primary}
            secondary={secondary}
          />
        </div>

        {/* foreground card */}
        <div style={{
          position: "absolute",
          top: 28,
          left: 20, right: 20,
          border: "1px solid #1a1a1a",
          borderRadius: 18,
          background: "#fff",
          padding: "16px 18px 18px",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={metaStyleFull}>{dateLabel}</div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <button onClick={onTrash} style={iconBtnStyleFull} title="Delete">
                <Icons.Trash size={18} color="#1a1a1a" />
              </button>
              <button onClick={onEdit} style={iconBtnStyleFull} title="Edit">
                <Icons.Edit size={18} color="#1a1a1a" />
              </button>
              <button onClick={onClose} style={iconBtnStyleFull} title="Close">
                <Icons.Close size={20} color="#1a1a1a" />
              </button>
            </div>
          </div>

          <div style={{
            fontFamily: "EB Garamond, serif",
            fontWeight: 700, fontSize: 26, lineHeight: 1.12,
            marginTop: 10,
            color: "#1a1a1a",
            letterSpacing: "-0.005em",
          }}>{event.title}</div>

          <div style={{
            fontFamily: "Delius, cursive", fontSize: 14, lineHeight: 1.4,
            marginTop: 12, color: "#222", whiteSpace: "pre-wrap",
          }}>{event.description}</div>

          {event.comments.length > 0 && (
            <div style={{ marginTop: 14, fontFamily: "Delius, cursive", fontSize: 13, lineHeight: 1.5, color: "#1a1a1a" }}>
              {event.comments.map((c, i) => (
                <div key={i}>{c.text} — {c.who}</div>
              ))}
            </div>
          )}

          <div style={{
            marginTop: 14,
            height: 200,
            borderRadius: 18,
            border: "1px solid #1a1a1a",
            background: event.meme ? `url(${event.meme}) center/cover no-repeat` : "#f5ede6",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Delius, cursive", fontSize: 13, color: "#777",
          }}>
            {!event.meme && "Insert Unhinged Meme Here"}
          </div>

          <div style={{
            marginTop: 14,
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ fontFamily: "Maitree, serif", fontSize: 12, color: "#3a352e" }}>
              Proposed by <strong style={{ fontWeight: 600 }}>{getMember(event.proposedBy).name}</strong>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AvatarStack memberIds={event.rsvps} size={26} max={4} overlap={9} />
              <RsvpPill
                count={event.rsvps.length}
                myRsvp={myRsvp}
                onClick={onToggleRsvp}
                primary={primary}
                secondary={secondary}
                variant={myRsvp ? "compact" : "proposed"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Add screen ────────────────────────────────────────────────────
function AddScreen({ initial, primary, secondary, calMonth, calYear, onMonthChange, onCancel, onSave }) {
  const [title, setTitle] = React.useState(initial?.title || "");
  const [description, setDescription] = React.useState(initial?.description || "");
  const [meme, setMeme] = React.useState(initial?.meme || null);
  const [date, setDate] = React.useState(initial?.date || `${calYear}-${String(calMonth + 1).padStart(2,"0")}-02`);
  const [time, setTime] = React.useState(initial?.time || "19:30");
  const fileRef = React.useRef(null);

  const [y, m, d] = date.split("-").map(Number);
  const selected = { year: y, month: m - 1, day: d };

  const dateLabel = (() => {
    const dt = new Date(y, m - 1, d);
    return `${WEEKDAYS_FULL[dt.getDay()]}, ${MONTH_NAMES[m - 1]} ${d}`;
  })();
  const timeLabel = (() => {
    let h = parseInt(time.slice(0, 2), 10);
    const mins = time.slice(3, 5);
    const ampm = h >= 12 ? "p.m." : "a.m.";
    h = h % 12; if (h === 0) h = 12;
    return `@ ${h}:${mins} ${ampm}`;
  })();

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setMeme(reader.result);
    reader.readAsDataURL(f);
  };

  const canSave = title.trim().length > 0;

  return (
    <div style={{ background: "#f7ecea", minHeight: "100%", paddingBottom: 24 }}>
      <div style={{ padding: "20px 20px 0" }}>
        <h1 style={pageTitle}>{initial ? "Edit" : "Add"}</h1>
      </div>

      <div style={{ padding: "16px 20px 0" }}>
        <div style={{
          border: "1px solid #1a1a1a",
          borderRadius: 18,
          background: "rgba(255,255,255,0.96)",
          padding: "16px 18px 18px",
          position: "relative",
        }}>
          {/* top bar: close + save */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button onClick={onCancel} style={iconBtnStyleFull} title="Cancel">
              <Icons.Close size={20} color="#1a1a1a" />
            </button>
            <button
              onClick={() => canSave && onSave({ title, description, date, time, meme })}
              disabled={!canSave}
              style={{
                height: 32, padding: "0 16px",
                borderRadius: 20,
                border: `2px solid ${primary}`,
                background: canSave ? primary : "transparent",
                fontFamily: "Delius, cursive", fontSize: 13, color: "#1a1a1a",
                cursor: canSave ? "pointer" : "not-allowed",
                opacity: canSave ? 1 : 0.5,
              }}
            >Save</button>
          </div>

          {/* title input */}
          <div style={{ marginTop: 14, borderBottom: "1px solid #6d7069", paddingBottom: 10 }}>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Add title"
              style={{
                width: "100%",
                border: "none", outline: "none", background: "transparent",
                fontFamily: "EB Garamond, serif", fontWeight: 700, fontSize: 24,
                letterSpacing: "-0.005em", color: "#1a1a1a",
                padding: 0,
              }}
            />
          </div>

          {/* date/time labels */}
          <div style={{
            marginTop: 14,
            display: "flex", justifyContent: "space-between",
            fontFamily: "Maitree, serif", fontSize: 12, color: "#1a1a1a",
          }}>
            <span>{dateLabel}</span>
            <span>{timeLabel}</span>
          </div>

          {/* time picker */}
          <input
            type="time"
            value={time}
            onChange={e => setTime(e.target.value)}
            style={{
              marginTop: 8,
              border: "1px solid #ddd", borderRadius: 10, padding: "4px 8px",
              fontFamily: "Maitree, serif", fontSize: 12,
              background: "#fff",
            }}
          />

          {/* mini calendar for date selection */}
          <div style={{ marginTop: 14 }}>
            <Calendar
              events={[]}
              meId="me"
              year={calYear}
              month={calMonth}
              selected={selected}
              onSelect={({ year, month, day }) => {
                setDate(`${year}-${String(month + 1).padStart(2,"0")}-${String(day).padStart(2,"0")}`);
              }}
              onMonthChange={onMonthChange}
              primary={primary}
              secondary={secondary}
              greenForSelected={true}
            />
          </div>

          {/* description */}
          <div style={{ marginTop: 14 }}>
            <input
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add description"
              style={{
                width: "100%",
                border: "none", outline: "none", background: "transparent",
                fontFamily: "Delius, cursive", fontSize: 16, color: "#1a1a1a",
                padding: 0,
              }}
            />
          </div>

          {/* meme */}
          <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={() => fileRef.current?.click()}
              style={{
                background: "transparent", border: "none",
                display: "flex", alignItems: "center", gap: 8,
                cursor: "pointer",
                fontFamily: "Delius, cursive", fontSize: 16, color: meme ? "#1a1a1a" : "#6d7069",
                padding: 0,
              }}
            >
              <Icons.Paperclip size={18} color="#6d7069" />
              {meme ? "Meme attached — tap to replace" : "Add meme"}
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
          </div>

          {meme && (
            <div style={{
              marginTop: 12,
              height: 160, borderRadius: 14,
              border: "1px solid #1a1a1a",
              background: `url(${meme}) center/cover no-repeat`,
            }} />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Group / Settings (lightweight placeholders so the tab bar all works) ───
function GroupScreen({ members, primary }) {
  return (
    <div style={{ background: "#f7ecea", minHeight: "100%", padding: 20 }}>
      <h1 style={pageTitle}>Group</h1>
      <div style={{
        marginTop: 16, padding: 16,
        border: "1px solid #1a1a1a", borderRadius: 18,
        background: "#fff",
      }}>
        <div style={{ fontFamily: "Delius, cursive", fontSize: 14, color: "#3a352e", marginBottom: 12 }}>
          Bucket List Baddies · 5 members
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {members.map(m => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <MemberAvatar member={m} size={36} />
              <div style={{ fontFamily: "Maitree, serif", fontSize: 14 }}>
                {m.name}{m.id === "me" ? " (you)" : ""}
              </div>
            </div>
          ))}
        </div>
        <button style={{
          marginTop: 18, height: 36, padding: "0 16px",
          borderRadius: 20, border: `2px solid ${primary}`, background: primary,
          fontFamily: "Delius, cursive", fontSize: 14, cursor: "pointer",
        }}>Invite a friend</button>
      </div>
    </div>
  );
}

function SettingsScreen() {
  const rows = [
    "Notifications", "Theme", "Default time", "Privacy", "Sign out",
  ];
  return (
    <div style={{ background: "#f7ecea", minHeight: "100%", padding: 20 }}>
      <h1 style={pageTitle}>Settings</h1>
      <div style={{
        marginTop: 16,
        border: "1px solid #1a1a1a", borderRadius: 18,
        background: "#fff", overflow: "hidden",
      }}>
        {rows.map((r, i) => (
          <div key={r} style={{
            padding: "14px 18px",
            borderTop: i === 0 ? "none" : "1px solid #f0e6df",
            fontFamily: "Maitree, serif", fontSize: 14,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <span>{r}</span>
            <Icons.ChevronRight size={16} color="#999" />
          </div>
        ))}
      </div>
    </div>
  );
}

// shared styles
const pageTitle = {
  fontFamily: "EB Garamond, serif",
  fontWeight: 700,
  fontSize: 36,
  letterSpacing: "-0.01em",
  color: "#1a1a1a",
  margin: 0,
};

const emptyStyle = {
  border: "1px dashed #cdb4a9",
  borderRadius: 18,
  background: "rgba(255,255,255,0.6)",
  padding: "24px 18px",
  textAlign: "center",
};

const metaStyleFull = {
  fontFamily: "Maitree, serif", fontSize: 12, color: "#3a352e",
};
const iconBtnStyleFull = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  padding: 4,
  display: "flex", alignItems: "center", justifyContent: "center",
};

Object.assign(window, {
  EventsScreen, ProposedScreen, ViewEventScreen, AddScreen,
  GroupScreen, SettingsScreen,
});
