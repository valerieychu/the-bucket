// Initial data for The Bucket prototype.
// Members of the friend group + seed events.

const MEMBERS = [
  { id: "me", name: "Me", color: "#E4B3B3" },
  { id: "ca", name: "CA",  color: "#B7C89E" },
  { id: "ky", name: "KY",  color: "#C8C19E" },
  { id: "sl", name: "SL",  color: "#9EC8C2" },
  { id: "jo", name: "JO",  color: "#C89EBE" },
];

// Seed events. RSVP'd by 'me' => goes to Events tab. Otherwise => Proposed.
const SEED_EVENTS = [
  {
    id: "ev_floral",
    title: "Floral garden party at Main Library",
    description: "Who doesn't love a nice floral garden party in the best library around?",
    date: "2026-04-04",
    time: "19:30",
    meme: "assets/meme-floral.png",
    proposedBy: "ca",
    rsvps: ["me", "ca", "ky", "sl", "jo"],
    comments: [
      { who: "Me", text: "omggg this is so slay" },
      { who: "CA", text: "YES!! SOO HYPED FOR THIS" },
      { who: "KY", text: "wait when is this again???" },
      { who: "SL", text: "GUYS trust. I will be there" },
    ],
  },
  {
    id: "ev_grad",
    title: "Graduation woo!!",
    description: "Let's graduate!",
    date: "2026-06-15",
    time: "09:30",
    meme: "assets/meme-graduation.png",
    proposedBy: "sl",
    rsvps: ["me", "ca", "ky", "sl"],
    comments: [],
  },
  {
    id: "ev_trip",
    title: "Post-grad trip",
    description: "Time to celebrate post-grad with a trip! Like if coming so that we can plan ahead!",
    date: "2026-06-22",
    time: "10:00",
    meme: "assets/meme-postgrad.png",
    proposedBy: "ky",
    rsvps: ["me", "ca", "ky"],
    comments: [],
  },
  {
    id: "ev_bouquet",
    title: "Make flower bouquets",
    description: "It's springtime and that means we need to make some flower bouquets!",
    date: "2026-04-08",
    time: "17:00",
    meme: "assets/meme-flower.png",
    proposedBy: "ca",
    rsvps: ["ca", "ky", "sl", "jo"],     // 'me' has NOT rsvp'd → Proposed
    comments: [],
  },
  {
    id: "ev_picnic",
    title: "Sunset picnic in the park",
    description: "Bring blankets, snacks, and your prettiest picnic basket. Aesthetic guaranteed.",
    date: "2026-04-19",
    time: "18:00",
    meme: null,
    proposedBy: "jo",
    rsvps: ["jo", "ky"],                  // proposed
    comments: [],
  },
];

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
const WEEKDAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const WEEKDAYS_FULL = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const WEEKDAYS_SHORT = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function formatEventDate(dateStr, timeStr) {
  // "2026-04-04", "19:30" => "Wednesday, April 4 @ 7:30 p.m."
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const wd = WEEKDAYS_FULL[dt.getDay()];
  const month = MONTH_NAMES[m - 1];
  let h = parseInt(timeStr.slice(0, 2), 10);
  const mins = timeStr.slice(3, 5);
  const ampm = h >= 12 ? "p.m." : "a.m.";
  h = h % 12;
  if (h === 0) h = 12;
  return `${wd}, ${month} ${d} @ ${h}:${mins} ${ampm}`;
}

function getMember(id) {
  return MEMBERS.find(m => m.id === id) || MEMBERS[0];
}

Object.assign(window, {
  MEMBERS, SEED_EVENTS,
  MONTH_NAMES, WEEKDAYS, WEEKDAYS_FULL, WEEKDAYS_SHORT,
  formatEventDate, getMember,
});
