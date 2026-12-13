/*
Ejercicio 7 — handleApiResponse

Crea tres types:

SuccessResponse:
- status: "success"
- data: string

ErrorResponse:
- status: "error"
- message: string

LoadingResponse:
- status: "loading"

Después crea un type ApiResponse que sea la unión de los tres tipos anteriores.

Crea una función llamada handleApiResponse.

La función debe:

- Recibir un parámetro response de tipo ApiResponse.
- Devolver siempre un string.

Comportamiento:

Si status es "success":
- Devuelve:
  "Data: User loaded"

Si status es "error":
- Devuelve:
  "Error: User not found"

Si status es "loading":
- Devuelve:
  "Loading..."

Importante:
- Debes crear tú todos los types.
- Usa una discriminated union basada en la propiedad status.
- Usa narrowing comprobando response.status.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type SuccessResponse = {
  status: "success";
  data: string;
};

type ErrorResponse = {
  status: "error";
  message: string;
};

type LoadingResponse = {
  status: "loading";
};

type ApiResponse = SuccessResponse | ErrorResponse | LoadingResponse;

const response1: ApiResponse = {
  status: "success",
  data: "User loaded",
};

const response2: ApiResponse = {
  status: "error",
  message: "User not found",
};

const response3: ApiResponse = {
  status: "loading",
};

function handleApiResponse(response: ApiResponse): string {
  switch (response.status) {
    case "success":
      return `Data: ${response.data}`;
    case "error":
      return `Error: ${response.message}`;
    case "loading":
      return "Loading...";
  }
}

console.log(handleApiResponse(response1));
console.log(handleApiResponse(response2));
console.log(handleApiResponse(response3));

// Resultado esperado:
// Data: User loaded
// Error: User not found
// Loading...

/*
Explanation:
The ApiResponse type is a discriminated union composed of:

SuccessResponse | ErrorResponse | LoadingResponse

All three types share the same property:

status

But each type uses a different literal value:

"success"
"error"
"loading"

The handleApiResponse function receives an ApiResponse and explicitly
returns a string.

The switch statement checks response.status.

When status is "success", TypeScript narrows response to SuccessResponse,
so response.data can be accessed safely.

When status is "error", TypeScript narrows response to ErrorResponse,
so response.message can be accessed safely.

When status is "loading", TypeScript knows that response is LoadingResponse.

The function uses the actual values stored inside the response instead
of hardcoding them, so it works correctly with different API responses.

Time Complexity: O(1)
The function performs a fixed number of checks and property accesses.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
