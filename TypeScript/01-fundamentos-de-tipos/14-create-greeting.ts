/*
Ejercicio 14 — createGreeting

Crea una función llamada createGreeting que reciba:

- name: string
- greeting: string con el valor por defecto "Hello"

La función debe devolver:

"<greeting>, <name>"

Ejemplos:

createGreeting("Marc")
createGreeting("Anna", "Good morning")

Requisitos:
- name debe ser string.
- greeting debe ser string.
- greeting debe tener "Hello" como valor por defecto.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

function createGreeting(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}`;
}

console.log(createGreeting("Marc"));
console.log(createGreeting("Anna", "Good morning"));

// Resultado esperado:
// Hello, Marc
// Good morning, Anna
