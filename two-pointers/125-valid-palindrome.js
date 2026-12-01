/**
 * LEETCODE 125: VALID PALINDROME
 *
 * THE CORE IDEA:
 * Check if a string is a palindrome by reading it simultaneously from both ends
 * moving inward. We must completely ignore casing, spaces, and punctuation.
 *
 * THREE STEPS:
 * 1. Initialize Two Pointers: Set 'l' at the start (0) and 'r' at the end (length - 1).
 * 2. Inward Scan with Filtering: Move pointers inward, skipping any non-alphanumeric characters.
 * 3. Compare and Validate: Convert matching valid characters to lowercase. If they mismatch,
 *    return false. Otherwise, keep moving until pointers meet or cross.
 *
 * BIG O COMPLEXITY:
 * - Time Complexity:  O(N) -> We inspect each character in the string at most once.
 * - Space Complexity: O(1) -> Constantly filtering characters on the fly uses no extra memory.
 */

/**
 * Helper function to determine if a single character is an alphanumeric character (0-9, A-Z, a-z).
 * Uses ASCII values for maximum performance.
 */
function isAlphanumeric(ch) {
  if (!ch || ch.length !== 1) return false;

  const code = ch.charCodeAt(0);
  return (
    (code >= 48 && code <= 57) ||   // 0-9
    (code >= 65 && code <= 90) ||   // A-Z
    (code >= 97 && code <= 122)     // a-z
  );
}

/**
 * Main function to evaluate whether the target string reads the same forwards and backwards.
 */
function isPalindrome(s) {
  // Step 1: Initialize boundaries at both extreme ends
  let l = 0;
  let r = s.length - 1;

  // Step 2 & 3: Scan moving inward until pointers meet in the dynamic center
  while (l < r) {
    // If the left character is invalid (space/punctuation), skip it and jump to next iteration
    if (!isAlphanumeric(s[l])) {
      l++;
      continue;
    }
    // If the right character is invalid (space/punctuation), skip it and jump to next iteration
    if (!isAlphanumeric(s[r])) {
      r--;
      continue;
    }

    // Step 3: Enforce case-insensitive comparison
    if (s[l].toLowerCase() !== s[r].toLowerCase()) {
      return false; // Break immediately upon finding a structural mismatch
    }

    // Advance both pointers closer together if characters match
    l++;
    r--;
  }

  // If the loop finishes without returning false, the string is a valid palindrome
  return true;
}
