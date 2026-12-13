/*
Ejercicio 11 — processSearchResult

Queremos modelar el resultado de una búsqueda que puede terminar de
tres formas diferentes.

Crea tres types:

FoundResult:
- status: "found"
- value: string
- index: number

NotFoundResult:
- status: "not-found"
- query: string

InvalidResult:
- status: "invalid"
- reason: string


Después crea un type SearchResult que sea la unión de los tres tipos anteriores.


Crea una función llamada processSearchResult que:

- Reciba un parámetro result de tipo SearchResult.
- Devuelva siempre un string.


Comportamiento:

Si status es "found":
- Devuelve:
  "Found 'TypeScript' at index 3"

Si status es "not-found":
- Devuelve:
  "No result for 'React'"

Si status es "invalid":
- Devuelve:
  "Invalid search: Query is empty"


IMPORTANTE:

Esta vez NO uses switch.

Quiero que resuelvas el narrowing utilizando condiciones if.

Además:

- Después de descartar un tipo, intenta aprovechar que TypeScript
  ya sabe cuáles son las posibilidades restantes.
- No hagas comprobaciones redundantes si no son necesarias.
- Usa los valores reales de cada objeto.
- El parámetro debe estar correctamente tipado.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type FoundResult = {
  status: "found";
  value: string;
  index: number;
};

type NotFoundResult = {
  status: "not-found";
  query: string;
};

type InvalidResult = {
  status: "invalid";
  reason: string;
};

type SearchResult = FoundResult | NotFoundResult | InvalidResult;

const result1: SearchResult = {
  status: "found",
  value: "TypeScript",
  index: 3,
};

const result2: SearchResult = {
  status: "not-found",
  query: "React",
};

const result3: SearchResult = {
  status: "invalid",
  reason: "Query is empty",
};

function processSearchResult(result: SearchResult): string {
  if (result.status === "found") {
    return `Found '${result.value}' at index ${result.index}`;
  } else if (result.status === "not-found") {
    return `No result for '${result.query}'`;
  } else {
    return `Invalid search: ${result.reason}`;
  }
}

console.log(processSearchResult(result1));
console.log(processSearchResult(result2));
console.log(processSearchResult(result3));

// Resultado esperado:
// Found 'TypeScript' at index 3
// No result for 'React'
// Invalid search: Query is empty

/*
Explanation:
The SearchResult type is a discriminated union composed of:

FoundResult | NotFoundResult | InvalidResult

All three types share the property:

status

with different literal values:

"found"
"not-found"
"invalid"

The processSearchResult function receives a SearchResult and explicitly
returns a string.

The first condition checks:

result.status === "found"

If true, TypeScript narrows result to FoundResult, so value and index
can be accessed safely.

If that condition is false, FoundResult is eliminated from the possible types.

The second condition checks:

result.status === "not-found"

If true, TypeScript narrows result to NotFoundResult, so query can be
accessed safely.

If both previous conditions are false, TypeScript knows that the only
remaining possible type is InvalidResult.

Therefore, reason can be accessed safely in the final else block.

This is an example of progressive narrowing.

Time Complexity: O(1)
The function performs a fixed number of checks.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
