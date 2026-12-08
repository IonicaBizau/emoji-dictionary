"use strict";

const unicodeMap = require("emoji-unicode-map")
    , nameMap = require("emoji-name-map")
    , emojiNames = require("emoji-names")
    , emojiChars = require("emoji-chars")
    , aliases = require("./aliases")
    ;

const dict = module.exports = {};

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
