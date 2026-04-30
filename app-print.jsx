// Print version: render all four screens on separate pages, no IOS bezel.

const { useState: useStateP } = React;

const PRIMARY = "#B7C89E";
const SECONDARY = "#E4B3B3";
const BG = "#f7ecea";

const printEvents = SEED_EVENTS;
const meId = "me";

function PrintFrame({ label, children }) {
  return (
    <section className="page" data-screen-label={label}>
      <div className="phone">
        <div className="phone-header">
          <Header
            groupName="The Bucket"
            members={MEMBERS}
            primary={PRIMARY}
            onShare={() => {}}
          />
        </div>
        <div className="phone-body">
          {children}
        </div>
        <div className="phone-tabbar">
          <TabBar active={label.includes("Events") ? "events"
            : label.includes("Proposed") ? "proposed"
            : label.includes("Add") ? "add"
            : label.includes("View") ? "events"
            : "events"} onChange={() => {}} secondary={SECONDARY} />
        </div>
      </div>
      <div className="page-caption">{label}</div>
    </section>
  );
}

function PrintApp() {
  const viewEvent = printEvents.find(e => e.id === "ev_floral");
  // Add screen: pre-fill with a fresh draft so it isn't blank
  const addInitial = {
    title: "Brunch on the rooftop",
    description: "Mimosas, sun, and a long table.",
    date: "2026-04-12",
    time: "11:30",
    meme: null,
  };

  return (
    <>
      <PrintFrame label="01 Events">
        <EventsScreen
          events={printEvents} meId={meId}
          primary={PRIMARY} secondary={SECONDARY}
          calMonth={3} calYear={2026}
          onMonthChange={() => {}}
          selected={{ year: 2026, month: 3, day: 4 }}
          onSelect={() => {}}
          onView={() => {}} onToggleRsvp={() => {}}
          onTrash={() => {}} onEdit={() => {}}
        />
      </PrintFrame>

      <PrintFrame label="02 Proposed">
        <ProposedScreen
          events={printEvents} meId={meId}
          primary={PRIMARY} secondary={SECONDARY}
          onView={() => {}} onToggleRsvp={() => {}}
          onTrash={() => {}} onEdit={() => {}}
        />
      </PrintFrame>

      <PrintFrame label="03 View Event">
        <ViewEventScreen
          event={viewEvent} meId={meId}
          primary={PRIMARY} secondary={SECONDARY}
          calMonth={3} calYear={2026}
          onMonthChange={() => {}}
          onClose={() => {}} onToggleRsvp={() => {}}
          onEdit={() => {}} onTrash={() => {}}
        />
      </PrintFrame>

      <PrintFrame label="04 Add">
        <AddScreen
          initial={addInitial}
          primary={PRIMARY} secondary={SECONDARY}
          calMonth={3} calYear={2026}
          onMonthChange={() => {}}
          onCancel={() => {}} onSave={() => {}}
        />
      </PrintFrame>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<PrintApp />);

// Auto-print after fonts + JSX are ready.
window.__readyToPrint = true;
