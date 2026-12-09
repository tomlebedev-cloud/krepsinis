// Players reported out, typed in by hand from the official injury reports before each round. The Betting and
// Ticket pages count them as not playing by default; a tick you set yourself on the Betting page still wins.
// team code -> { player code: { note, until } }. "until" = the last date (YYYY-MM-DD) the entry applies to;
// after it the entry is ignored, so short absences don't linger. The player code is the one in the player's
// address on the site (#player/...). Only a team's three most productive regulars change the prediction.
const INJURIES = {
  source: "EuroLeague injury report / Eurohoops; round 16: BasketGuru, Euro Fantasy Hoops",
  taken: "2026-12-09",
  teams: {
    ASV: {
      "015163": { note: "doubtful, travelled to the US", until: "2026-12-11" },  // Patty Mills
    },
    BAR: {
      "009862": { note: "ankle sprain, about six weeks", until: "2027-01-15" },  // Kevin Punter
      "011199": { note: "right knee, 3-4 months from 2026-11-22", until: "2027-03-15" },  // Josh Nebo
    },
    BAS: {
      "011284": { note: "left thigh", until: "2026-12-11" },  // Kenneth Faried
    },
    BES: {
      "013383": { note: "ACL, Round 13", until: "2027-06-30" },  // Wenyen Gabriel
    },
    OLY: {
      "010042": { note: "knee surgery, out about six months", until: "2027-04-30" },  // Jean Montero
    },
    PAN: {
      "007866": { note: "groin", until: "2026-12-13" },  // Konstantinos Mitoglou
      "008084": { note: "out since Round 6", until: "2026-12-13" },  // Eleftherios Mantzoukas
    },
    RED: {
      "010262": { note: "quad, at least a month from 2026-12-02", until: "2026-12-31" },  // Nikola Djurisic
    },
    ZAL: {
      "007513": { note: "knee surgery, out for months", until: "2027-02-28" },  // Dovydas Giedraitis
    },
  },
};
