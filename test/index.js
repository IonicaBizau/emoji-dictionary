"use strict";

const assert = require("assert")
    , emoji = require("../lib")
    ;

// Basic usage
assert.strictEqual(emoji.getName("😍"), "heart_eyes");
assert.strictEqual(emoji.getUnicode("heart_eyes"), "😍");
assert.strictEqual(emoji.getUnicode(":heart_eyes:"), "😍");
assert.strictEqual(emoji.getUnicode("not_an_emoji"), undefined);

// GitHub aliases (#14)
assert.strictEqual(emoji.getUnicode("collision"), "💥");
assert.strictEqual(emoji.getUnicode(":collision:"), "💥");

// Flags by country code and by full name (#12)
assert.strictEqual(emoji.getUnicode("ua"), "🇺🇦");
assert.strictEqual(emoji.getUnicode("ukraine"), "🇺🇦");
assert.strictEqual(emoji.getUnicode("us"), "🇺🇸");
assert.strictEqual(emoji.getUnicode("usa"), "🇺🇸");
assert.strictEqual(emoji.getUnicode("united_states"), "🇺🇸");
assert.strictEqual(emoji.getUnicode("gb"), "🇬🇧");
assert.strictEqual(emoji.getUnicode("germany"), "🇩🇪");

// Country codes do not override the existing names
assert.strictEqual(emoji.getUnicode("tm"), "™️");
assert.strictEqual(emoji.getUnicode("japan"), "🗾");

// Unchanged lists
assert.ok(emoji.names.indexOf("heart_eyes") !== -1);
assert.ok(emoji.unicode.indexOf("😍") !== -1);

console.log("All tests passed.");
