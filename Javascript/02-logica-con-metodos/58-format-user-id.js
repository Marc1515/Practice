function formatUserId(number) {
  return number.toString().padStart(5, "0");
}

console.log(formatUserId(42));
// "00042"

/* I first use `toString()` to convert the number into a string.

Then I use `padStart()` to make the string reach a length of 5 characters.

I pass `"0"` as the padding character, so zeros are added at the beginning when necessary.

If the string already has 5 or more characters, `padStart()` leaves it unchanged.

The time complexity is O(k), where k is the final length of the string.

The space complexity is O(k) because new strings are created. */
