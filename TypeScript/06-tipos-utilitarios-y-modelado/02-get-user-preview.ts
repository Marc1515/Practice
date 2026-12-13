/*
BLOQUE 6 — EJERCICIO 2: getUserPreview

Crea un tipo UserPreview utilizando Pick para
seleccionar únicamente id, name y email.

Implementa una función que reciba un usuario
completo y devuelva un nuevo objeto que contenga
únicamente las propiedades seleccionadas.

No debes modificar el objeto original.
*/

export {};

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  active: boolean;
}

type UserPreview = Pick<User, "id" | "name" | "email">;

function getUserPreview(user: User): UserPreview {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

const user: User = {
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  password: "secret123",
  active: true,
};

console.log(getUserPreview(user));
console.log(user);

/*
RESULTADOS ESPERADOS:

{
  id: 1,
  name: "Marc",
  email: "marc@example.com"
}

{
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  password: "secret123",
  active: true
}
*/

/*
EXPLICACIÓN:

1. Pick<User, "id" | "name" | "email"> crea un nuevo
   tipo que contiene únicamente las tres propiedades
   seleccionadas de la interfaz User.

2. La función getUserPreview recibe un objeto User
   y declara UserPreview como tipo de retorno.

3. Construimos un nuevo objeto seleccionando
   explícitamente id, name y email.

4. No utilizamos el operador spread porque copiaría
   también las propiedades password y active.

5. El objeto original no se modifica y el resultado
   contiene únicamente la información solicitada.

TIME COMPLEXITY: O(1)
- Accedemos directamente a tres propiedades.
- No utilizamos bucles ni recorremos el objeto.
- El número de operaciones es constante.

SPACE COMPLEXITY: O(1)
- Creamos un nuevo objeto con tres propiedades.
- El espacio utilizado es constante.
*/
