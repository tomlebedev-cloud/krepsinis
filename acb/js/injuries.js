// Players reported out, typed in by hand from the official injury reports before each round. The Betting and
// Ticket pages count them as not playing by default; a tick you set yourself on the Betting page still wins.
// team code -> { player code: { note, until } }. "until" = the last date (YYYY-MM-DD) the entry applies to;
// after it the entry is ignored, so short absences don't linger. The player code is the one in the player's
// address on the site (#player/...). Only a team's three most productive regulars change the prediction.
const INJURIES = {
  source: "ACB parte médico, jornada 10",
  taken: "2026-12-06",
  teams: {
    3: {
      "30005464": { note: "baja, jornada 10", until: "2026-12-06" },  // Kenneth Faried
      "20210830": { note: "baja, jornada 10", until: "2026-12-06" },  // Tadas Sedekerskis
    },
    12: {
      "30001899": { note: "broken hand", until: "2026-12-31" },  // Toni Nakic
    },
  },
};
