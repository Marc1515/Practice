function maskCardNumber(number) {
  const lastFour = number.slice(-4);

  return lastFour.padStart(number.length, "*");
}

console.log(maskCardNumber("1234567812345678"));
