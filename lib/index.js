"use strict";

const unicodeMap = require("emoji-unicode-map")
    , nameMap = require("emoji-name-map")
    , emojiNames = require("emoji-names")
    , emojiChars = require("emoji-chars")
    , aliases = require("./aliases")
    ;

const dict = module.exports = {};

// Common names which are not available in the emoji library
const ALIASES = {
    // GitHub shortcodes
    collision: "boom"

    // Full names for the flags named by their country code
  , china: "cn"
  , european_union: "eu"
  , france: "fr"
  , germany: "de"
  , italy: "it"
  , russia: "ru"
  , south_korea: "kr"
  , spain: "es"
  , united_kingdom: "uk"
  , great_britain: "uk"
  , united_states: "us"
  , usa: "us"
};

const REGIONAL_INDICATOR_A = 0x1F1E6;

// Maps the lowercase ISO country codes to the flag emojis
// (e.g. "ua" => "🇺🇦"), without overriding the existing names
const flagCodes = {};
emojiChars.forEach(char => {
    const codePoints = Array.from(char).map(c => c.codePointAt(0));
    if (codePoints.length !== 2 || !codePoints.every(c => c >= REGIONAL_INDICATOR_A && c <= REGIONAL_INDICATOR_A + 25)) {
        return;
    }
    const code = String.fromCharCode.apply(String, codePoints.map(c => c - REGIONAL_INDICATOR_A + 97));
    if (!nameMap.emoji[code]) {
        flagCodes[code] = char;
    }
});

/**
 * getName
 * Gets the name of the unicode emoji.
 *
 * @name getName
 * @function
 * @param {String} unicodeChar The emoji unicode character.
 * @return {String} The emoji name.
 */
dict.getName = function (unicodeChar) {
    return unicodeMap.get(unicodeChar);
};

/**
 * getUnicode
 * Gets the unicode character by providing the emoji name. Flags can also be
 * found by their country code (e.g. `ua`) or full name (e.g. `united_states`).
 *
 * @name getUnicode
 * @function
 * @param {String} name The emoji name.
 * @return {String} The emoji unicode character.
 */
dict.getUnicode = function (name) {
    if (name.charAt(0) === ":") {
        name = name.slice(1, -1);
    }
    return nameMap.get(name) || (
        Object.prototype.hasOwnProperty.call(aliases, name)
            ? nameMap.get(aliases[name])
            : undefined
    );
};

dict.names = emojiNames;
dict.unicode = emojiChars;
