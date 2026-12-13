function countWordsWithExtraSpaces(text) {
  return text
    .trim()
    .split(" ")
    .filter((x) => x !== "").length;
}

console.log(countWordsWithExtraSpaces("JavaScript     is   fun"));
