/*
Ejercicio 6 — formatNickname

Crea una función llamada formatNickname que reciba:

- name: string
- nickname: string o null

La función debe devolver:

Si nickname contiene un string:
"Marc (Pepo)"

Si nickname es null:
"Marc has no nickname"

Requisitos:
- El parámetro name debe ser string.
- nickname debe aceptar exactamente string o null.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

function formatNickname(name: string, nickname: string | null): string {
  if (nickname === null) {
    return `${name} has no nickname`;
  }

  return `${name} (${nickname})`;
}

console.log(formatNickname("Marc", "Pepo"));
console.log(formatNickname("Anna", null));

// Resultado esperado:
// Marc (Pepo)
// Anna has no nickname

/*
Explanation:
The function receives two parameters:

- name: string
- nickname: string | null

The "|" symbol creates a union type.

This means nickname can contain either:
- a string
- null

The function checks whether nickname is null.

If it is null, the function returns a message saying that the user
has no nickname.

Otherwise, TypeScript knows that nickname must be a string, so it can
be safely used inside the returned message.

This behavior is called type narrowing: after checking one possible
type, TypeScript can determine the remaining type automatically.

Time Complexity: O(1)
The function performs a fixed number of operations.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
