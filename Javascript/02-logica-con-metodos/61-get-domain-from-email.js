function getEmailDomain(email) {
  return email.split("@")[1];
}

console.log(getEmailDomain("marc@gmail.com"));

/* I use `split("@")` to divide the email string into two parts: the username and the domain.

Then I access index `1` to return the domain part.

For example, `"marc@gmail.com"` becomes `["marc", "gmail.com"]`.

The time complexity is O(n) because JavaScript needs to process the email string.

The space complexity is O(n) because `split()` creates a new array containing the separated parts. */
