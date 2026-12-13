function getFileExtension(file) {
  return file.split(".").at(-1);
}

console.log(getFileExtension("photo.jpg"));

/* I use `split(".")` to divide the filename into parts wherever a dot appears.

Then I use `pop()` to remove and return the last element of the resulting array.

This works even with filenames such as `"archive.tar.gz"` because the last element is `"gz"`.

The time complexity is O(n) because `split()` needs to process the filename.

The space complexity is O(n) because `split()` creates a new array containing the different parts.
 */
