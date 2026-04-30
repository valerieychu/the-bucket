// EventCard + screen components for The Bucket.

function EventCard({
  event, meId, primary, secondary,
  onView, onToggleRsvp, onTrash, onEdit,
  variant = "compact", // "compact" (Events list) | "proposed" (Proposed list, larger meme)
}) {
  const myRsvp = event.rsvps.includes(meId);
  const dateLabel = formatEventDate(event.date, event.time);
  const hasMeme = !!event.meme;

  const cardStyle = {
    position: "relative",
    border: "1px solid #1a1a1a",
    borderRadius: 18,
    background: "rgba(255,255,255,0.92)",
    padding: 16,
    overflow: "hidden",
  };

  // Top-right action icons
  const TopActions = (
    <div style={{
      position: "absolute", top: 14, right: 14,
      display: "flex", gap: 12, zIndex: 2,
    }}>
      <button onClick={onTrash} style={iconBtnStyle} title="Delete event">
        <Icons.Trash size={16} color="#1a1a1a" />
      </button>
      <button onClick={onEdit} style={iconBtnStyle} title="Edit event">
        <Icons.Edit size={16} color="#1a1a1a" />
      </button>
    </div>
  );

  if (variant === "compact") {
    // Two-col: text left, meme + icon row right (no absolute icons here)
    return (
      <div style={cardStyle}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 130px", gap: 14 }}>
          <div style={{ minWidth: 0 }}>
            <div style={metaStyle}>{dateLabel}</div>
            <div style={titleStyle}>{event.title}</div>
            <div style={descStyle}>{event.description}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={onTrash} style={iconBtnStyle} title="Delete event">
                <Icons.Trash size={16} color="#1a1a1a" />
              </button>
              <button onClick={onEdit} style={iconBtnStyle} title="Edit event">
                <Icons.Edit size={16} color="#1a1a1a" />
              </button>
            </div>
            <div style={{
              width: 130, height: 130,
              borderRadius: 16,
              border: "1px solid #1a1a1a",
              background: hasMeme ? `url(${event.meme}) center/cover no-repeat` : "#f5ede6",
              display: "flex", alignItems: "center", justifyContent: "center",
              textAlign: "center",
              fontFamily: "Delius, cursive", fontSize: 12, color: "#666",
              padding: 8,
            }}>
              {!hasMeme && "Insert Unhinged Meme Here"}
            </div>
          </div>
        </div>

        <div style={{
          marginTop: 16,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 10,
        }}>
          <button onClick={onView} style={pillBtnStyle(primary)}>View More</button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <AvatarStack memberIds={event.rsvps} size={24} max={4} overlap={8} />
            <RsvpPill
              count={event.rsvps.length}
              myRsvp={myRsvp}
              onClick={onToggleRsvp}
              primary={primary}
              secondary={secondary}
              variant="compact"
            />
          </div>
        </div>
      </div>
    );
  }

  // "proposed" variant — meme is full-width, big
  return (
    <div style={cardStyle}>
      {TopActions}
      <div style={{ display: "flex", flexDirection: "column", paddingRight: 64 /* leave room for top-right icons */ }}>
        <div style={metaStyle}>{dateLabel}</div>
        <div style={{ ...titleStyle, fontSize: 20, marginTop: 4, lineHeight: 1.2 }}>{event.title}</div>
      </div>
      <div style={{ ...descStyle, marginTop: 8 }}>{event.description}</div>
      <div style={{
        marginTop: 12,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: 10,
      }}>
        <div style={{ fontFamily: "Maitree, serif", fontSize: 12, color: "#3a352e" }}>
          Proposed by <strong style={{ fontWeight: 600 }}>{getMember(event.proposedBy).name}</strong>
        </div>
        <button onClick={onView} style={pillBtnStyle(primary)}>View More</button>
      </div>

      <div style={{
        marginTop: 14,
        height: 180,
        borderRadius: 18,
        border: "1px solid #1a1a1a",
        background: hasMeme ? `url(${event.meme}) center/cover no-repeat` : "#f5ede6",
        display: "flex", alignItems: "center", justifyContent: "center",
        textAlign: "center",
        fontFamily: "Delius, cursive", fontSize: 13, color: "#777",
      }}>
        {!hasMeme && "Insert Unhinged Meme Here"}
      </div>

      <div style={{
        marginTop: 12,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <AvatarStack memberIds={event.rsvps} size={26} max={4} overlap={9} />
        <RsvpPill
          count={event.rsvps.length}
          myRsvp={myRsvp}
          onClick={onToggleRsvp}
          primary={primary}
          secondary={secondary}
          variant="proposed"
        />
      </div>
    </div>
  );
}

function RsvpPill({ count, myRsvp, onClick, primary, secondary, variant }) {
  // Events tab: pink background, primary border (already RSVP'd state)
  // Proposed tab: white bg, pink outline (not RSVP'd state)
  const proposedLook = variant === "proposed";
  const bg = myRsvp ? secondary : (proposedLook ? "#fff" : secondary);
  const border = myRsvp ? `2px solid ${primary}` : `2px solid ${secondary}`;
  return (
    <button onClick={onClick} style={{
      height: 32,
      padding: "0 12px",
      minWidth: 56,
      borderRadius: 20,
      border,
      background: bg,
      display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
      fontFamily: "Delius, cursive", fontSize: 13, color: "#1a1a1a",
      cursor: "pointer",
    }} title={myRsvp ? "De-RSVP" : "RSVP"}>
      <span>{count}</span>
      <Icons.ThumbsUp size={14} filled={myRsvp} color="#1a1a1a" />
    </button>
  );
}

const iconBtnStyle = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  padding: 4,
  display: "flex", alignItems: "center", justifyContent: "center",
};

const metaStyle = {
  fontFamily: "Maitree, serif",
  fontSize: 12,
  color: "#3a352e",
};
const titleStyle = {
  fontFamily: "EB Garamond, serif",
  fontWeight: 700,
  fontSize: 20,
  lineHeight: 1.15,
  letterSpacing: "-0.005em",
  color: "#1a1a1a",
  marginTop: 6,
};
const descStyle = {
  fontFamily: "Delius, cursive",
  fontSize: 14,
  lineHeight: 1.35,
  color: "#222",
  marginTop: 8,
};

const pillBtnStyle = (primary) => ({
  height: 32,
  padding: "0 16px",
  borderRadius: 20,
  border: `2px solid ${primary}`,
  background: "transparent",
  fontFamily: "Delius, cursive",
  fontSize: 13,
  color: "#1a1a1a",
  cursor: "pointer",
});

Object.assign(window, { EventCard });
