/*
Ejercicio 5 — normalizeApiResponse

Una API puede responder de tres formas diferentes:

1. Success
2. Validation error
3. Server error

Queremos transformar cualquiera de esas respuestas en un formato
normalizado que pueda consumir fácilmente el frontend.


--------------------------------------------------
1. USER
--------------------------------------------------

Crea una interface User:

- readonly id: number
- name: string
- email: string


--------------------------------------------------
2. SUCCESS RESPONSE
--------------------------------------------------

Crea una interface SuccessResponse:

- status: "success"
- statusCode: 200
- data: {
    user: User
    token: string
  }


--------------------------------------------------
3. VALIDATION ERROR RESPONSE
--------------------------------------------------

Crea una interface ValidationError:

- field: string
- message: string


Crea una interface ValidationErrorResponse:

- status: "validation-error"
- statusCode: 400
- errors: ValidationError[]


--------------------------------------------------
4. SERVER ERROR RESPONSE
--------------------------------------------------

Crea una interface ServerErrorResponse:

- status: "server-error"
- statusCode: 500
- message: string
- retryable: boolean


--------------------------------------------------
5. API RESPONSE
--------------------------------------------------

Crea un type ApiResponse que pueda ser:

- SuccessResponse
- ValidationErrorResponse
- ServerErrorResponse


--------------------------------------------------
6. NORMALIZED SUCCESS
--------------------------------------------------

Crea una interface NormalizedSuccess:

{
  ok: true;
  statusCode: number;
  userName: string;
  userEmail: string;
  token: string;
}


--------------------------------------------------
7. NORMALIZED FAILURE
--------------------------------------------------

Crea una interface NormalizedFailure:

{
  ok: false;
  statusCode: number;
  errorMessage: string;
  canRetry: boolean;
}


--------------------------------------------------
8. NORMALIZED RESPONSE
--------------------------------------------------

Crea un type NormalizedResponse:

NormalizedSuccess | NormalizedFailure


--------------------------------------------------
9. FUNCIÓN
--------------------------------------------------

Crea:

normalizeApiResponse(response: ApiResponse): NormalizedResponse


La función debe transformar cada respuesta:


SUCCESS

Input:

{
  status: "success",
  statusCode: 200,
  data: {
    user: {
      id: 1,
      name: "Marc",
      email: "marc@example.com"
    },
    token: "abc123"
  }
}

Output:

{
  ok: true,
  statusCode: 200,
  userName: "Marc",
  userEmail: "marc@example.com",
  token: "abc123"
}


--------------------------------------------------

VALIDATION ERROR

Input:

{
  status: "validation-error",
  statusCode: 400,
  errors: [
    {
      field: "email",
      message: "Invalid email"
    },
    {
      field: "password",
      message: "Password too short"
    }
  ]
}

Output:

{
  ok: false,
  statusCode: 400,
  errorMessage: "email: Invalid email | password: Password too short",
  canRetry: false
}


--------------------------------------------------

SERVER ERROR

Input:

{
  status: "server-error",
  statusCode: 500,
  message: "Database unavailable",
  retryable: true
}

Output:

{
  ok: false,
  statusCode: 500,
  errorMessage: "Database unavailable",
  canRetry: true
}


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Usa interface para las estructuras de objetos.

- Usa type para:
    ApiResponse
    NormalizedResponse

- No uses any.

- La función debe declarar explícitamente:

    : NormalizedResponse

- Usa response.status para hacer narrowing.

- No puedes acceder a propiedades específicas antes de comprobar
  qué tipo de response tienes.

Por ejemplo, esto NO debería hacerse directamente:

    response.data
    response.errors
    response.retryable

porque no existen en todos los tipos.


- Para ValidationErrorResponse debes construir errorMessage
  recorriendo el array de errors.

Puedes usar:

- switch
- if
- map
- join


DATOS DE PRUEBA:
*/

export {};

interface User {
  readonly id: number;
  name: string;
  email: string;
}

interface SuccessResponse {
  status: "success";
  statusCode: 200;
  data: {
    user: User;
    token: string;
  };
}

interface ValidationError {
  field: string;
  message: string;
}

interface ValidationErrorResponse {
  status: "validation-error";
  statusCode: 400;
  errors: ValidationError[];
}

interface ServerErrorResponse {
  status: "server-error";
  statusCode: 500;
  message: string;
  retryable: boolean;
}

type ApiResponse =
  | SuccessResponse
  | ValidationErrorResponse
  | ServerErrorResponse;

interface NormalizedSuccess {
  ok: true;
  statusCode: number;
  userName: string;
  userEmail: string;
  token: string;
}

interface NormalizedFailure {
  ok: false;
  statusCode: number;
  errorMessage: string;
  canRetry: boolean;
}

type NormalizedResponse = NormalizedSuccess | NormalizedFailure;

const successResponse: ApiResponse = {
  status: "success",
  statusCode: 200,
  data: {
    user: {
      id: 1,
      name: "Marc",
      email: "marc@example.com",
    },
    token: "abc123",
  },
};

const validationResponse: ApiResponse = {
  status: "validation-error",
  statusCode: 400,
  errors: [
    {
      field: "email",
      message: "Invalid email",
    },
    {
      field: "password",
      message: "Password too short",
    },
  ],
};

const serverResponse: ApiResponse = {
  status: "server-error",
  statusCode: 500,
  message: "Database unavailable",
  retryable: true,
};

function normalizeApiResponse(response: ApiResponse): NormalizedResponse {
  if (response.status === "success") {
    return {
      ok: true,
      statusCode: response.statusCode,
      userName: response.data.user.name,
      userEmail: response.data.user.email,
      token: response.data.token,
    };
  } else if (response.status === "validation-error") {
    const errorMessage = response.errors
      .map((item) => {
        return `${item.field}: ${item.message}`;
      })
      .join(" | ");

    return {
      ok: false,
      statusCode: response.statusCode,
      errorMessage,
      canRetry: false,
    };
  } else {
    return {
      ok: false,
      statusCode: response.statusCode,
      errorMessage: response.message,
      canRetry: response.retryable,
    };
  }
}

console.log(normalizeApiResponse(successResponse));
console.log(normalizeApiResponse(validationResponse));
console.log(normalizeApiResponse(serverResponse));

/*
Resultados esperados:

{
  ok: true,
  statusCode: 200,
  userName: "Marc",
  userEmail: "marc@example.com",
  token: "abc123"
}

{
  ok: false,
  statusCode: 400,
  errorMessage: "email: Invalid email | password: Password too short",
  canRetry: false
}

{
  ok: false,
  statusCode: 500,
  errorMessage: "Database unavailable",
  canRetry: true
}
*/

/*
Explanation:
- User, SuccessResponse, ValidationError, ValidationErrorResponse,
  ServerErrorResponse, NormalizedSuccess, and NormalizedFailure are
  defined as interfaces because they describe object structures.

- ApiResponse is a union type:

    SuccessResponse
    | ValidationErrorResponse
    | ServerErrorResponse

- NormalizedResponse is another union type:

    NormalizedSuccess
    | NormalizedFailure

- The status property works as a discriminant for ApiResponse.

- When checking:

    response.status === "success"

  TypeScript narrows response to SuccessResponse.

  This allows access to properties that only exist in SuccessResponse:

    response.data
    response.data.user
    response.data.token

- When checking:

    response.status === "validation-error"

  TypeScript narrows response to ValidationErrorResponse.

  This allows access to:

    response.errors

- The validation errors are transformed using map():

    { field: "email", message: "Invalid email" }

  becomes:

    "email: Invalid email"

- join(" | ") combines all validation error messages into a single string.

- In the final else block, TypeScript knows that response cannot be
  SuccessResponse or ValidationErrorResponse.

  Therefore, it must be ServerErrorResponse.

  This allows access to:

    response.message
    response.retryable

- retryable is mapped directly to canRetry so that the normalized response
  preserves whether the server operation can be attempted again.

- The function converts several different API response structures into only
  two frontend-friendly result structures:

    NormalizedSuccess
    NormalizedFailure

- This makes the consuming code simpler because it can later discriminate
  using:

    response.ok

Time Complexity: O(n)
- SuccessResponse and ServerErrorResponse are processed in O(1).
- ValidationErrorResponse traverses the errors array using map(), and join()
  also processes the generated strings.
- Therefore, in the worst case, the time complexity is O(n), where n is the
  number of validation errors.

Space Complexity: O(n)
- For a validation error response, map() creates a new array containing the
  formatted error strings.
- join() also produces the final combined string.
- Therefore, the auxiliary memory grows with the number of validation errors.
- Success and server error responses only require O(1) additional space.
*/
