// Bookmaker odds published with the site (winner, overtime included), used when you
// haven't typed your own for a game on the Betting page. Update by hand before each week of games:
// game code -> { ml: [home, away], hcp: [home line, home, away], tot: [line, over, under] }
// The game code is the number at the end of the game's address on the site (#game/11600).
const BOOK_ODDS = {
  source: "TopSport",
  taken: "2026-12-04",
  games: {
    // week 5 (taken 2026-10-13)
    11600: { ml: [2.75, 1.40] },  // Šiauliai – Rytas
    11601: { ml: [3.00, 1.33] },  // Jonava – Neptūnas
    11605: { ml: [3.00, 1.33] },  // Nevėžis – Lietkabelis
    11606: { ml: [1.55, 2.30] },  // Juventus – Gargždai
    11602: { ml: [1.01, 10.00] }, // Žalgiris – Tauragė
    // week 11 (taken 2026-12-04; first seen 2026-12-02)
    11633: { ml: [1.89, 1.92], open: [1.85, 1.85] },  // Šiauliai – Neptūnas
    11634: { ml: [1.71, 2.15], open: [1.65, 2.10] },  // Jonava – Tauragė
    11635: { ml: [1.61, 2.34], open: [1.90, 1.80] },  // Juventus – Lietkabelis
    11636: { ml: [1.10, 6.20], open: [1.10, 6.00] },  // Žalgiris – Rytas
    11637: { ml: [1.58, 2.28], open: [1.30, 3.00] },  // Gargždai – Nevėžis
    // later
    11614: { ml: [4.00, 1.22] },  // week 8: Rytas – Žalgiris
  },
};
