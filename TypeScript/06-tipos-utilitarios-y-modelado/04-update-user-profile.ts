/*
BLOQUE 6 — EJERCICIO 4: updateUserProfile

Implementa una función que permita actualizar
parcialmente el perfil de un usuario.

Requisitos:
1. Combinar Partial y Omit.
2. Excluir id y createdAt de los cambios permitidos.
3. Permitir actualizar name, email y active.
4. Devolver un nuevo objeto de tipo User.
5. No modificar el usuario original.
6. Garantizar que id y createdAt no cambien.
*/

export {};

interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
  createdAt: Date;
}

type UserProfileChanges = Partial<Omit<User, "id" | "createdAt">>;

function updateUserProfile(user: User, userChanges: UserProfileChanges): User {
  return {
    ...user,
    ...userChanges,
    id: user.id,
    createdAt: user.createdAt,
  };
}

const user: User = {
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  active: true,
  createdAt: new Date("2026-01-15"),
};

console.log(
  updateUserProfile(user, {
    name: "Carlos",
  }),
);

console.log(
  updateUserProfile(user, {
    email: "new@example.com",
    active: false,
  }),
);

console.log(user);

/*
RESULTADOS ESPERADOS:

Primera actualización:
{
  id: 1,
  name: "Carlos",
  email: "marc@example.com",
  active: true,
  createdAt: 2026-01-15
}

Segunda actualización:
{
  id: 1,
  name: "Marc",
  email: "new@example.com",
  active: false,
  createdAt: 2026-01-15
}

El objeto user original debe permanecer sin cambios.
*/

/*
EXPLICACIÓN:

1. Omit<User, "id" | "createdAt"> crea un tipo
   que excluye las propiedades id y createdAt.

2. Partial convierte todas las propiedades restantes
   en opcionales, permitiendo actualizar únicamente
   los campos que necesitemos.

3. La función recibe el usuario original y un objeto
   con los cambios permitidos.

4. El primer spread (...user) copia todas las
   propiedades originales en un nuevo objeto.

5. El segundo spread (...userChanges) sobrescribe
   las propiedades que queremos actualizar.

6. Finalmente, asignamos explícitamente id y
   createdAt con los valores del usuario original.

7. De esta manera, ambas propiedades quedan
   protegidas incluso si userChanges contiene
   esos campos inesperadamente durante la ejecución.

8. La función devuelve un nuevo objeto User
   sin modificar el objeto original.

TIME COMPLEXITY: O(n + m)
- n representa las propiedades del usuario original.
- m representa las propiedades del objeto de cambios.
- Ambos operadores spread copian sus propiedades.
- Como los tipos tienen un número fijo de propiedades
  en este ejercicio, la complejidad es O(1).

SPACE COMPLEXITY: O(n + m)
- Se crea un nuevo objeto con las propiedades
  originales y los cambios aplicados.
- No se crean copias adicionales de objetos anidados.
- Para los objetos de tamaño fijo de este ejercicio,
  la complejidad es O(1).
*/
