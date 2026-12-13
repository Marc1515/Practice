/*
Ejercicio 12 — formatSearchQuery

Queremos representar distintas formas de buscar un usuario.

Crea dos types:

EmailQuery:
- email: string

UsernameQuery:
- username: string


Después crea un type SearchQuery que pueda ser:

- number
- string
- EmailQuery
- UsernameQuery


Crea una función llamada formatSearchQuery que:

- Reciba un parámetro query de tipo SearchQuery.
- Devuelva siempre un string.


Comportamiento:

Si query es number:
- representa un ID
- devuelve:
  "Search by ID: 15"

Si query es string:
- representa un nombre
- devuelve:
  "Search by name: Marc"

Si query es EmailQuery:
- devuelve:
  "Search by email: marc@email.com"

Si query es UsernameQuery:
- devuelve:
  "Search by username: marc_dev"


IMPORTANTE:

Esta vez tendrás que combinar distintas formas de narrowing.

Piensa:

1. ¿Cómo puedes distinguir number y string?
2. Una vez descartados los tipos primitivos, query será un objeto.
3. ¿Cómo puedes distinguir EmailQuery de UsernameQuery?

No uses:
- any
- switch

El parámetro debe estar tipado.
El retorno debe estar tipado explícitamente.
*/

export {};

type EmailQuery = {
  email: string;
};

type UsernameQuery = {
  username: string;
};

type SearchQuery = number | string | EmailQuery | UsernameQuery;

const query1 = 15;

const query2 = "Marc";

const query3 = {
  email: "marc@email.com",
};

const query4 = {
  username: "marc_dev",
};

function formatSearchQuery(query: SearchQuery): string {
  if (typeof query === "number") {
    return `Search by ID: ${query}`;
  } else if (typeof query === "string") {
    return `Search by name: ${query}`;
  } else if ("email" in query) {
    return `Search by email: ${query.email}`;
  } else {
    return `Search by username: ${query.username}`;
  }
}

console.log(formatSearchQuery(query1));
console.log(formatSearchQuery(query2));
console.log(formatSearchQuery(query3));
console.log(formatSearchQuery(query4));

// Resultado esperado:
// Search by ID: 15
// Search by name: Marc
// Search by email: marc@email.com
// Search by username: marc_dev

/*
Explanation:
The SearchQuery type is a union composed of:

number | string | EmailQuery | UsernameQuery

The formatSearchQuery function receives a SearchQuery and explicitly
returns a string.

The first condition uses typeof to check whether query is a number.

If it is, TypeScript narrows query to number and the function treats it
as an ID.

The second condition checks whether query is a string.

If it is, TypeScript narrows query to string and the function treats it
as a name.

If neither condition is true, TypeScript knows that query must now be:

EmailQuery | UsernameQuery

The `in` operator is then used to check whether the object contains
the email property.

If "email" exists, TypeScript narrows query to EmailQuery.

Otherwise, the only remaining possible type is UsernameQuery, so
query.username can be accessed safely.

This exercise combines typeof narrowing and property-based narrowing
with the `in` operator.

Time Complexity: O(1)
The function performs a fixed number of type and property checks.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
