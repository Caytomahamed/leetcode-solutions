/**
 * Checks if two strings are isomorphic (share the exact same structural pattern).
 *
 * Time Complexity:  O(n) - We loop through the strings exactly once.
 * Space Complexity: O(k) - Where k is the size of the unique character set (at most O(1) since ASCII/Unicode is fixed).
 *
 * @param {string} s - The first input string.
 * @param {string} t - The second input string.
 * @return {boolean} - True if the strings are isomorphic, false otherwise.
 */
var isIsomorphic = function (s, t) {
  // Edge Case: Strings with different lengths cannot have the same pattern
  if (s.length !== t.length) return false;

  // Track one-to-one connections in both directions
  const mapS = new Map(); // Tracks: what character in S turns into which character in T
  const mapT = new Map(); // Tracks: which character in T is claimed by which character in S

  // Loop through both strings simultaneously index by index
  for (let i = 0; i < s.length; i++) {
    const charS = s[i];
    const charT = t[i];

    // Rule 1: Check if charS already has a partner, and if it matches the current charT
    if (mapS.has(charS) && mapS.get(charS) !== charT) {
      return false; // Broken consistency (e.g., 'o' trying to turn into both 'a' and 'r' in "foo"/"bar")
    }

    // Rule 2: Check if charT has already been claimed by a completely different charS
    if (mapT.has(charT) && mapT.get(charT) !== charS) {
      return false; // Broken uniqueness (e.g., 'x' trying to be shared by both 'a' and 'b' in "abacba"/"xxyyxz")
    }

    // Lock in the exclusive 1-to-1 relationship
    mapS.set(charS, charT);
    mapT.set(charT, charS);
  }

  // All characters mapped perfectly without any rule violations
  return true;
};

// --- Test Cases ---
console.log(isIsomorphic('egg', 'add')); // true  (e->a, g->d)
console.log(isIsomorphic('paper', 'title')); // true  (p->t, a->i, e->l, r->e)
console.log(isIsomorphic('f11', 'b23')); // false (1 tries to map to both 2 and 3)
console.log(isIsomorphic('abacba', 'xxyyxz')); // false (x tries to map to both a and b)
