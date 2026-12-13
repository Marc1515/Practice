/*
Ejercicio 13 — formatGreeting

Crea una función llamada formatGreeting que reciba:

- name: string
- title: string opcional

La función debe devolver:

Si title existe:
"Hello, Mr. Marc"

Si title no existe:
"Hello, Marc"

Ejemplos:

formatGreeting("Marc", "Mr.")
formatGreeting("Anna")

Requisitos:
- name debe ser string.
- title debe ser un parámetro opcional.
- NO uses string | undefined manualmente.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

function formatGreeting(name: string, title?: string): string {
  return title !== undefined ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}

console.log(formatGreeting("Marc", "Mr."));
console.log(formatGreeting("Anna"));

// Resultado esperado:
// Hello, Mr. Marc
// Hello, Anna

/*
Explanation:
The function receives two parameters:

- name: string
- title?: string

The "?" makes title an optional parameter.

This means the function can be called with:

formatGreeting("Marc", "Mr.")

or:

formatGreeting("Anna")

When title is not provided, its value is undefined.

The function checks whether title is different from undefined.

If title exists, it returns a greeting including the title.

Otherwise, it returns a greeting using only the name.

Optional parameters are useful when some information is not always
required by the function.

Time Complexity: O(n)
The returned string depends on the length of the input strings.

Space Complexity: O(n)
A new string is created whose size depends on the input.
*/
