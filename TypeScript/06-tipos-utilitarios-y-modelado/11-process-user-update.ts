export {};

// Ejercicio 11 — Modelado de DTOs

interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin" | "user";
  bio?: string;
}

type UpdateUserDto = Partial<Pick<User, "name" | "role" | "bio">>;

type PublicUserDto = Required<Omit<User, "email" | "passwordHash">>;

type UserUpdateResult = {
  request: {
    userId: number;
    changes: UpdateUserDto;
  };
  response: PublicUserDto;
};

function processUserUpdate(
  user: Readonly<User>,
  changes: UpdateUserDto,
): UserUpdateResult {
  return {
    request: {
      userId: user.id,
      changes: changes,
    },
    response: {
      id: user.id,
      name: changes.name ?? user.name,
      role: changes.role ?? user.role,
      bio: changes.bio ?? user.bio ?? "No biography available",
    },
  };
}

// TESTS

const user: User = {
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  passwordHash: "hashed_password_123",
  role: "user",
};

// TEST 1
console.log(
  processUserUpdate(user, {
    name: "Marc España",
    role: "admin",
  }),
);

// Resultado esperado:
// {
//   request: {
//     userId: 1,
//     changes: {
//       name: "Marc España",
//       role: "admin"
//     }
//   },
//   response: {
//     id: 1,
//     name: "Marc España",
//     role: "admin",
//     bio: "No biography available"
//   }
// }

// TEST 2
console.log(
  processUserUpdate(user, {
    bio: "Frontend Developer",
  }),
);

// Resultado esperado:
// {
//   request: {
//     userId: 1,
//     changes: {
//       bio: "Frontend Developer"
//     }
//   },
//   response: {
//     id: 1,
//     name: "Marc",
//     role: "user",
//     bio: "Frontend Developer"
//   }
// }

// TEST 3: El usuario original no debe modificarse.
console.log(user);

/*
Explanation:
This function processes a user profile update and returns
an object containing the update request and the updated
public user profile.

Partial<Pick<User, ...>> creates an UpdateUserDto that
allows updating only name, role, and bio. All three
properties are optional.

Required<Omit<User, ...>> creates a PublicUserDto by
removing email and passwordHash and making all remaining
properties mandatory.

Readonly<User> prevents direct modification of the
original user through the function parameter.

The request contains the user's ID and the provided
changes.

The response explicitly selects only public properties
to prevent private information from being exposed.

The nullish coalescing operator (??) prioritizes updated
values over original values. For bio, it also provides
a default value when neither value is defined.

The original user object is not modified.

Time Complexity: O(1)
- The function accesses and assigns a fixed number
  of properties.
- No loops or operations dependent on input size
  are performed.

Space Complexity: O(1)
- Two new objects of fixed size are created.
- The changes object is referenced, not copied.
- No additional data structures dependent on input
  size are required.
*/
