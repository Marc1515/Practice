export function getTicketPrice(age: number): number {
  if (age < 5) {
    return 0;
  }

  if (age < 18) {
    return 8;
  }

  if (age < 65) {
    return 15;
  }

  return 10;
}
