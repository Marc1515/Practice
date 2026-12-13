export {};

// Ejercicio 9 — Omit<T> + Required<T>

interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin" | "user";
  bio?: string;
}

type PublicUser = Required<Omit<User, "email" | "passwordHash">>;

function createPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    name: user.name,
    role: user.role,
    bio: user.bio ?? "No biography available",
  };
}

// TEST 1
console.log(
  createPublicUser({
    id: 1,
    name: "Marc",
    email: "marc@example.com",
    passwordHash: "hashed_password_123",
    role: "admin",
  }),
);

// Resultado esperado:
// {
//   id: 1,
//   name: "Marc",
//   role: "admin",
//   bio: "No biography available"
// }

// TEST 2
console.log(
  createPublicUser({
    id: 2,
    name: "Alex",
    email: "alex@example.com",
    passwordHash: "hashed_password_456",
    role: "user",
    bio: "Frontend Developer",
  }),
);

// Resultado esperado:
// {
//   id: 2,
//   name: "Alex",
//   role: "user",
//   bio: "Frontend Developer"
// }
