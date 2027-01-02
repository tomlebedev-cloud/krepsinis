// Bookmaker odds published with the site (winner, overtime included), used when you
// haven't typed your own for a game on the Betting page. Update by hand before each round:
// game code -> { ml: [home, away], hcp: [home line, home, away], tot: [line, over, under] }
// The game code is the number at the end of the game's address on the site (#game/105401).
const BOOK_ODDS = {
  source: "TopSport",
  taken: "2027-01-02",
  games: {
    // round 2, postponed game (taken 2026-10-14)
    105384: { ml: [1.26, 3.95] },  // Joventut – Andorra
    // round 4 (taken 2026-10-14)
    105402: { ml: [2.24, 1.53] },  // Manresa – Unicaja
    105403: { ml: [1.62, 2.07] },  // Andorra – Breogán
    105404: { ml: [1.44, 2.45] },  // Burgos – Obradoiro
    105405: { ml: [1.44, 2.45] },  // Girona – Coruña
    105406: { ml: [1.34, 2.80] },  // Zaragoza – Lleida
    105407: { ml: [1.11, 4.90] },  // Real Madrid – Bilbao Basket
    105408: { ml: [1.19, 3.85] },  // Valencia Basket – UCAM Murcia
    105409: { ml: [1.53, 2.24] },  // Tenerife – Baskonia
    105410: { ml: [1.62, 2.07] },  // Joventut – Barça
    // round 10 (taken 2026-12-02)
    105456: { ml: [3.00, 1.31] },  // Lleida – Tenerife
    105457: { ml: [1.92, 1.73] },  // Obradoiro – Bilbao Basket
    105458: { ml: [1.34, 2.85] },  // Zaragoza – Breogán
    105459: { ml: [1.44, 2.45] },  // Manresa – Coruña
    105460: { ml: [3.80, 1.19] },  // Girona – Barça
    105461: { ml: [1.02, 8.60] },  // Real Madrid – Andorra
    105462: { ml: [2.34, 1.49] },  // Burgos – Joventut
    105463: { ml: [1.37, 2.70] },  // Baskonia – UCAM Murcia
    105464: { ml: [1.92, 1.73] },  // Unicaja – Valencia Basket
    // round 16 (taken 2027-01-02, the day of the first games)
    105510: { ml: [3.80, 1.27] },  // Obradoiro – Valencia Basket
    105511: { ml: [1.35, 3.25] },  // Unicaja – Bilbao Basket
    105512: { ml: [1.13, 6.00] },  // Real Madrid – Tenerife
    105513: { ml: [2.34, 1.61] },  // Breogán – UCAM Murcia
    105514: { ml: [2.15, 1.71] },  // Lleida – Girona
    105515: { ml: [1.71, 2.15] },  // Andorra – Burgos
    105516: { ml: [1.14, 5.20] },  // Joventut – Coruña
    105517: { ml: [1.29, 3.35] },  // Zaragoza – Manresa
    105518: { ml: [1.49, 2.50] },  // Barça – Baskonia
  },
};
