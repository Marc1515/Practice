/*
Ejercicio 6 — updateProperty

Queremos crear una función genérica que permita actualizar una propiedad
de cualquier objeto de forma segura.

La función debe llamarse:

updateProperty


Debe recibir:

1. Un objeto.
2. Una propiedad válida de ese objeto.
3. Un nuevo valor para esa propiedad.


Debe devolver:

- Un NUEVO objeto con la propiedad actualizada.
- El objeto original no debe modificarse.


--------------------------------------------------
EJEMPLO
--------------------------------------------------

interface User {
  id: number;
  name: string;
  active: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
  active: true,
};


const updatedUser = updateProperty(
  user,
  "name",
  "Anna"
);


Resultado:

{
  id: 1,
  name: "Anna",
  active: true
}


--------------------------------------------------
LO IMPORTANTE DEL TIPADO
--------------------------------------------------

Esto debe ser válido:

updateProperty(user, "name", "Anna");

porque:

name -> string


Esto también:

updateProperty(user, "active", false);

porque:

active -> boolean


Y esto:

updateProperty(user, "id", 10);

porque:

id -> number


--------------------------------------------------
PERO ESTO DEBERÍA DAR ERROR
--------------------------------------------------

updateProperty(user, "name", 100);

Porque "name" requiere:

string


También debería dar error:

updateProperty(user, "active", "yes");

Porque "active" requiere:

boolean


Y también:

updateProperty(user, "email", "test@example.com");

Porque "email" no existe en User.


--------------------------------------------------
OTRO TIPO
--------------------------------------------------

interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

const product: Product = {
  id: 10,
  name: "Keyboard",
  price: 79.99,
  inStock: true,
};


Debe funcionar:

const updatedProduct = updateProperty(
  product,
  "price",
  69.99
);


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

interface User {
  id: number;
  name: string;
  active: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
  active: true,
};


interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

const product: Product = {
  id: 10,
  name: "Keyboard",
  price: 79.99,
  inStock: true,
};


const updatedUserName = updateProperty(
  user,
  "name",
  "Anna"
);

const updatedUserStatus = updateProperty(
  user,
  "active",
  false
);

const updatedProductPrice = updateProperty(
  product,
  "price",
  69.99
);


console.log(updatedUserName);
console.log(updatedUserStatus);
console.log(updatedProductPrice);



Resultados esperados:

{
  id: 1,
  name: "Anna",
  active: true
}

{
  id: 1,
  name: "Marc",
  active: false
}

{
  id: 10,
  name: "Keyboard",
  price: 69.99,
  inStock: true
}



--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Debes usar DOS generics.
- Una generic representa el objeto.
- La otra representa una key válida del objeto.
- Debes usar keyof.
- El tipo del nuevo valor debe depender de la key elegida.
- Debes usar T[K] en algún lugar de la firma.
- Debes devolver el mismo tipo de objeto recibido.
- No modifiques el objeto original.
- No uses any.
- No uses unknown.
- No uses "as".
- No uses overloads.
*/

export {};

interface User {
  id: number;
  name: string;
  active: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
  active: true,
};

interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

const product: Product = {
  id: 10,
  name: "Keyboard",
  price: 79.99,
  inStock: true,
};

const updatedUserName = updateProperty(user, "name", "Anna");

const updatedUserStatus = updateProperty(user, "active", false);

const updatedProductPrice = updateProperty(product, "price", 69.99);

function updateProperty<T, K extends keyof T>(
  object: T,
  key: K,
  value: T[K],
): T {
  return {
    ...object,
    [key]: value,
  };
}

console.log(updatedUserName);
console.log(updatedUserStatus);
console.log(updatedProductPrice);

/*
Explanation:
- The function declares two generic type parameters:

    <T, K extends keyof T>

- T represents the complete object type.

- keyof T produces a union containing all valid keys of T.

- K represents one specific key of T.

- The constraint:

    K extends keyof T

  ensures that the key passed to the function must exist in the object.

- The value parameter uses:

    T[K]

  which means:
  "the type of property K inside T".

Example:

    interface User {
      id: number;
      name: string;
      active: boolean;
    }

If:

    K = "name"

then:

    T[K] = User["name"] = string

Therefore:

    updateProperty(user, "name", "Anna")

is valid, but:

    updateProperty(user, "name", 100)

is rejected by TypeScript.

- The return type is T because the function returns the same object structure
  with one property updated.

- The spread operator:

    ...object

  creates a new object instead of modifying the original one.

- The computed property:

    [key]: value

  dynamically replaces the selected property.

- The original object remains unchanged.

- This function preserves three important relationships:

    object -> T
    property -> K
    new value -> T[K]

Time Complexity: O(n)
- The spread operator copies the enumerable properties of the object.
- If the object has n properties, creating the new object requires O(n) time.

Space Complexity: O(n)
- A new object containing the copied properties is created.
- Therefore, the additional memory grows with the number of object properties.
*/
