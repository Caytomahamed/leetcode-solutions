/**
 * LEETCODE 290: WORD PATTERN
 *
 * Time Complexity:  O(n) - Where n is the number of characters in the pattern / words in s.
 * Space Complexity: O(n) - To store the split words array and the map pairs.
 *
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPattern = function (pattern, s) {
  // Fix 1: Split the words ONCE at the beginning
  const words = s.split(' ');

  // Edge Case: If the number of keys doesn't match the number of words, it's impossible
  if (pattern.length !== words.length) return false;

  // Track one-to-one connections in both directions
  const mapP = new Map(); // Tracks: Letter -> Word
  const mapS = new Map(); // Tracks: Word -> Letter

  // Loop through both sets simultaneously
  for (let i = 0; i < pattern.length; i++) {
    const charP = pattern[i];
    const word = words[i];

    // Rule 1: Check if this letter already has a different word partner
    if (mapP.has(charP) && mapP.get(charP) !== word) {
      return false;
    }

    // Rule 2: Check if this word was already claimed by a different letter
    // Fix 2: Changed mapP to mapS here to check the correct map!
    if (mapS.has(word) && mapS.get(word) !== charP) {
      return false;
    }

    // Lock in the exclusive 1-to-1 relationship
    mapP.set(charP, word);
    mapS.set(word, charP);
  }

  // All pairs mapped perfectly without any rule violations
  return true;
};

// --- Test Cases ---
console.log(wordPattern('abba', 'dog cat cat dog')); // true
console.log(wordPattern('abba', 'dog cat cat fish')); // false
console.log(wordPattern('aaaa', 'dog cat cat dog')); // false
console.log(wordPattern('abba', 'dog dog dog dog')); // false (Caught perfectly by Fix 2)