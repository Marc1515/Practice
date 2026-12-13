/*
BLOQUE 6 — EJERCICIO 1: updateUser

Implementa una función que actualice parcialmente
los datos de un usuario utilizando Partial.

Requisitos:
1. Recibir un usuario y un objeto de cambios.
2. Permitir actualizar una o varias propiedades.
3. No modificar el objeto original.
4. Devolver un objeto de tipo User.
*/

export {};

interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

type UserChanges = Partial<User>;

function updateUser(user: User, changes: UserChanges): User {
  return {
    ...user,
    ...changes,
  };
}

const user: User = {
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  active: true,
};

console.log(updateUser(user, { name: "Carlos" }));

console.log(
  updateUser(user, {
    email: "new@example.com",
    active: false,
  }),
);

console.log(user);

/*
RESULTADOS ESPERADOS:

{
  id: 1,
  name: "Carlos",
  email: "marc@example.com",
  active: true
}

{
  id: 1,
  name: "Marc",
  email: "new@example.com",
  active: false
}

{
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  active: true
}
*/

/*
EXPLICACIÓN:

1. Partial<User> convierte todas las propiedades de User
   en opcionales, permitiendo actualizar solo las necesarias.

2. La función recibe el usuario original y un objeto
   que contiene las propiedades que queremos actualizar.

3. El operador spread (...user) copia las propiedades
   del usuario original en un nuevo objeto.

4. El segundo spread (...changes) sobrescribe las
   propiedades existentes con los nuevos valores.

5. La función devuelve un nuevo objeto de tipo User
   sin modificar el objeto original.

TIME COMPLEXITY: O(n)
- Los operadores spread copian las propiedades de los
  objetos recibidos.
- n representa el número de propiedades del usuario.
- Como User tiene un número fijo de propiedades,
  en este ejercicio concreto el coste es O(1).

SPACE COMPLEXITY: O(n)
- Se crea un nuevo objeto con las propiedades del usuario.
- El espacio necesario depende del número de propiedades.
- Para este User de tamaño fijo, el coste es O(1).
*/
