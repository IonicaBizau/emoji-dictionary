"use strict";

const nameMap = require("emoji-name-map");

// Alternative names (e.g. GitHub's emoji names) pointing to the canonical names
const aliases = module.exports = {
    collision: "boom"

    // Full country names for the flags which are named by their country code
  , china: "cn"
  , france: "fr"
  , germany: "de"
  , italy: "it"
  , japan: "jp"
  , russia: "ru"
  , south_korea: "kr"
  , spain: "es"
  , turkey: "tr"
  , united_kingdom: "uk"
  , great_britain: "uk"
  , united_states: "us"
  , usa: "us"
  , european_union: "eu"
};

// Country codes (e.g. "ua") for the flags which are named by the full
// country name (e.g. "ukraine"). The code is computed from the regional
// indicator symbols the flag is made of. Existing emoji names are not
// overridden (e.g. "ng" stays 🆖, not the flag of Nigeria).
const REGIONAL_A = 0x1F1E6;
Object.keys(nameMap.emoji).forEach(name => {
    const chars = Array.from(nameMap.emoji[name]);
    if (chars.length !== 2) { return; }
    const code = chars.map(c => {
        const cp = c.codePointAt(0) - REGIONAL_A;
        return cp >= 0 && cp < 26 ? String.fromCharCode(97 + cp) : "";
    }).join("");
    if (code.length === 2 && !nameMap.emoji[code] && !aliases[code]) {
        aliases[code] = name;
    }
});
