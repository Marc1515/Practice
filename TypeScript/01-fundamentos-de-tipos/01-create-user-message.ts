/*
Ejercicio 1 — createUserMessage

Crea una función llamada createUserMessage que reciba:

- name: un string
- age: un number
- isActive: un boolean

La función debe devolver un string con este formato:

"Marc is 34 years old and is active."

Si isActive es false:

"Marc is 34 years old and is inactive."

Requisitos:
- Define explícitamente el tipo de cada parámetro.
- Define explícitamente el tipo de retorno de la función.
- No uses any.
*/

function createUserMessage(
  name: string,
  age: number,
  activity: boolean,
): string {
  if (!activity) {
    return `${name} is ${age} years old and is inactive.`;
  }

  return `${name} is ${age} years old and is active.`;
}

console.log(createUserMessage("Marc", 34, true));
console.log(createUserMessage("Anna", 28, false));

// Resultado esperado:
// Marc is 34 years old and is active.
// Anna is 28 years old and is inactive.

/*
Explanation:
The function receives three typed parameters:

- name: string
- age: number
- activity: boolean

It explicitly declares that it returns a string using ": string".

If activity is false, the function returns a message saying that the user
is inactive.

Otherwise, it returns a message saying that the user is active.

TypeScript ensures that the function cannot be called with values of the
wrong type, such as a number for name or a string for age.

Time Complexity: O(1)
The function performs a fixed number of operations regardless of the input.

Space Complexity: O(1)
The function only creates the returned string and does not use additional
data structures whose size depends on the input.
*/
