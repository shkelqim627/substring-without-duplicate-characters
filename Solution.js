/**
 * How I found the solution
 *
 * To solve "Longest Substring Without Repeating Characters",
 * I realized that checking all possible substrings would be too slow,
 * especially because the string length can be very large.
 *
 * Instead, I used the sliding window technique.
 *
 * I keep two pointers:
 * - left: start of the current window
 * - right: end of the current window
 *
 * I also use a Set to store characters currently in the window.
 *
 * As I move the right pointer:
 * - If the character is not in the Set, I add it and update the max length.
 * - If the character already exists, I move the left pointer forward,
 *   removing characters from the Set until the duplicate is removed.
 *
 * This way, the window always contains unique characters.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

function lengthOfLongestSubstring(s) {
  let set = new Set();
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }

    set.add(s[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}


console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(lengthOfLongestSubstring("bbbbb"));    // 1
console.log(lengthOfLongestSubstring("pwwkew"));   // 3
