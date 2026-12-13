export {};

// Ejercicio 12 — Final del Bloque 6

type Role = "admin" | "editor" | "viewer";

interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  bio?: string;
}

type UpdateUserDto = Partial<Pick<User, "name" | "role" | "bio">>;

type PublicUserDto = Required<Omit<User, "email" | "passwordHash">>;

type RoleCounts = Record<Role, number>;

type TeamUpdateReport = {
  users: PublicUserDto[];
  roleCounts: RoleCounts;
  updatedUserId: number | null;
};

function buildTeamUpdateReport(
  users: Readonly<User>[],
  targetUserId: number,
  changes: UpdateUserDto,
): TeamUpdateReport {
  let updatedUserId: number | null = null;

  const updatedUsers = users.map((item) => {
    if (item.id === targetUserId) {
      updatedUserId = item.id;
      return {
        id: item.id,
        name: changes.name ?? item.name,
        role: changes.role ?? item.role,
        bio: changes.bio ?? item.bio ?? "No biography available",
      };
    }
    return {
      id: item.id,
      name: item.name,
      role: item.role,
      bio: item.bio ?? "No biography available",
    };
  });

  const roleCounts = updatedUsers.reduce(
    (acc, user) => {
      acc[user.role]++;

      return acc;
    },
    {
      admin: 0,
      editor: 0,
      viewer: 0,
    },
  );

  return {
    users: updatedUsers,
    roleCounts,
    updatedUserId,
  };
}

// TESTS

const users: User[] = [
  {
    id: 1,
    name: "Marc",
    email: "marc@example.com",
    passwordHash: "hash123",
    role: "viewer",
  },
  {
    id: 2,
    name: "Alex",
    email: "alex@example.com",
    passwordHash: "hash456",
    role: "editor",
    bio: "UI Designer",
  },
  {
    id: 3,
    name: "Sam",
    email: "sam@example.com",
    passwordHash: "hash789",
    role: "admin",
  },
];

// TEST 1
console.log(
  buildTeamUpdateReport(users, 1, {
    name: "Marc España",
    role: "admin",
    bio: "Full Stack Developer",
  }),
);

// Resultado esperado:
// {
//   users: [
//     {
//       id: 1,
//       name: "Marc España",
//       role: "admin",
//       bio: "Full Stack Developer"
//     },
//     {
//       id: 2,
//       name: "Alex",
//       role: "editor",
//       bio: "UI Designer"
//     },
//     {
//       id: 3,
//       name: "Sam",
//       role: "admin",
//       bio: "No biography available"
//     }
//   ],
//   roleCounts: {
//     admin: 2,
//     editor: 1,
//     viewer: 0
//   },
//   updatedUserId: 1
// }

// TEST 2
console.log(
  buildTeamUpdateReport(users, 99, {
    role: "admin",
  }),
);

// Resultado esperado:
// updatedUserId: null
// roleCounts: {
//   admin: 1,
//   editor: 1,
//   viewer: 1
// }
// users conserva los valores originales,
// pero sin información privada y con bio definida.

// TEST 3
console.log(users);

// El array y los objetos originales
// deben permanecer sin modificaciones.
