/**
 * LEETCODE 136: SINGLE NUMBER
 *
 * Problem Statement:
 * Given a non-empty array of integers 'nums', every element appears twice except for one.
 * Find that single one.
 */

// =========================================================================
// APPROACH 1: YOUR ORIGINAL HASH MAP SOLUTION (Fixed)
// =========================================================================
/**
 * Finds the single number using a frequency tracker Map.
 *
 * Time Complexity:  O(n) - We loop through the array and map elements.
 * Space Complexity: O(n) - The Map grows larger based on the unique numbers in the array.
 *
 * @param {number[]} nums
 * @return {number}
 */
var singleNumberMap = function (nums) {
  // Make a map to store the frequency (counts) of each number
  const freq = new Map();

  // Loop through and store each number and its count
  for (const num of nums) {
    const count = (freq.get(num) || 0) + 1;
    freq.set(num, count);
  }

  // Loop through the frequency map and look for the number with a count of 1
  for (const [key, count] of freq) {
    if (count === 1) {
      return key; // Fixed: Returns just the number itself (LeetCode expects an integer, not an array)
    }
  }
};

// =========================================================================
// APPROACH 2: THE ADVANCED BITWISE XOR SOLUTION (Interviewer's Choice)
// =========================================================================
/**
 * Finds the single number using the bitwise XOR (^) operator.
 *
 * XOR Golden Rules:
 * 1. num ^ num = 0  (Identical numbers cancel each other out completely)
 * 2. num ^ 0   = num (Any number combined with zero stays exactly the same)
 *
 * Time Complexity:  O(n) - We loop through the array exactly once.
 * Space Complexity: O(1) - Constant Space! We only use one single variable ('result'), saving massive memory.
 *
 * @param {number[]} nums
 * @return {number}
 */
var singleNumberXOR = function (nums) {
  // Start our tracking switch at 0
  let result = 0;

  // Loop through every number in the array
  for (const num of nums) {
    // XOR the current number with our running result [1]
    // Duplicate numbers will automatically turn each other OFF and reset back to 0!
    result = result ^ num;
  }

  // The only number left standing is the one that didn't have a matching duplicate
  return result;
};

// =========================================================================
// TEST CASES
// =========================================================================

console.log('--- Testing Map Approach ---');
console.log(singleNumberMap([2, 2, 1])); // Output: 1
console.log(singleNumberMap([4, 1, 2, 1, 2])); // Output: 4

console.log('\n--- Testing XOR Approach (O(1) Space) ---');
console.log(singleNumberXOR([2, 2, 1])); // Output: 1
console.log(singleNumberXOR([4, 1, 2, 1, 2])); // Output: 4
