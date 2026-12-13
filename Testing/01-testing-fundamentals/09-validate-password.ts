export function validatePassword(password: string): string[] {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Password must have at least 8 characters");
  }

  if (!/[0-9]/.test(password)) {
    errors.push("Password must contain a number");
  }

  return errors;
}
