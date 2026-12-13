/*
BLOQUE 6 — EJERCICIO 3: createUser

Crea un tipo CreateUserInput utilizando Omit
para excluir id y createdAt de la interfaz User.

Implementa una función que reciba los datos
necesarios para registrar un usuario y devuelva
un objeto User completo.

Requisitos:
1. Utilizar Omit para definir CreateUserInput.
2. Asignar automáticamente id = 1.
3. Asignar la fecha actual a createdAt.
4. No modificar el objeto original.
5. Declarar explícitamente el tipo de retorno.
*/

export {};

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  active: boolean;
  createdAt: Date;
}

type CreateUserInput = Omit<User, "id" | "createdAt">;

function createUser(user: CreateUserInput): User {
  return {
    ...user,
    id: 1,
    createdAt: new Date(),
  };
}

const userData: CreateUserInput = {
  name: "Marc",
  email: "marc@example.com",
  password: "secret123",
  active: true,
};

const newUser = createUser(userData);

console.log(newUser);
console.log(userData);

/*
RESULTADO ESPERADO:

{
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  password: "secret123",
  active: true,
  createdAt: [fecha actual]
}

El objeto userData debe permanecer sin cambios.
*/

/*
EXPLICACIÓN:

1. Omit<User, "id" | "createdAt"> crea un nuevo tipo
   a partir de User, excluyendo las propiedades
   id y createdAt.

2. La función createUser recibe un objeto de tipo
   CreateUserInput y devuelve un objeto de tipo User.

3. Asignamos automáticamente el valor 1 a id.

4. Utilizamos el operador spread (...user) para
   copiar las propiedades recibidas en un nuevo objeto.

5. new Date() genera la fecha y hora actuales
   y las asigna a createdAt.

6. La función devuelve un objeto User completo
   sin modificar el objeto original.

TIME COMPLEXITY: O(n)
- El operador spread copia las propiedades del objeto.
- n representa el número de propiedades recibidas.
- Como CreateUserInput tiene un número fijo de
  propiedades, en este ejercicio el coste es O(1).

SPACE COMPLEXITY: O(n)
- Creamos un nuevo objeto con las propiedades del usuario.
- El espacio necesario depende del número de propiedades.
- Para este objeto de tamaño fijo, el coste es O(1).
*/
