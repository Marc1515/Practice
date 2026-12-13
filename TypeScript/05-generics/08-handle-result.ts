/*
Ejercicio 8 — handleResult

Queremos modelar el resultado de diferentes operaciones.

Una operación puede:

1. Terminar correctamente y devolver datos.
2. Fallar y devolver información sobre el error.

Pero tanto los datos correctos como el error pueden tener tipos diferentes
dependiendo de la operación.


--------------------------------------------------
1. SUCCESS RESULT
--------------------------------------------------

Crea una interface genérica llamada:

SuccessResult

Debe recibir un generic T.

Estructura:

{
  success: true;
  data: T;
}


--------------------------------------------------
2. ERROR RESULT
--------------------------------------------------

Crea una interface genérica llamada:

ErrorResult

Debe recibir un generic E.

Estructura:

{
  success: false;
  error: E;
}


--------------------------------------------------
3. RESULT
--------------------------------------------------

Crea un type genérico llamado:

Result

Debe recibir DOS generics:

T -> tipo de los datos correctos
E -> tipo del error

Result debe poder ser:

SuccessResult<T>

o:

ErrorResult<E>


--------------------------------------------------
4. USER
--------------------------------------------------

Crea una interface User:

{
  id: number;
  name: string;
}


--------------------------------------------------
5. API ERROR
--------------------------------------------------

Crea una interface ApiError:

{
  code: number;
  message: string;
}


--------------------------------------------------
6. RESULTADOS DE PRUEBA
--------------------------------------------------

Crea:

const successfulUserResult

Su tipo debe ser:

Result<User, ApiError>

y su valor:

{
  success: true,
  data: {
    id: 1,
    name: "Marc"
  }
}


Después crea:

const failedUserResult

También debe ser:

Result<User, ApiError>

pero su valor:

{
  success: false,
  error: {
    code: 404,
    message: "User not found"
  }
}


--------------------------------------------------
7. FUNCIÓN getResultValue
--------------------------------------------------

Crea una función genérica:

getResultValue

Debe:

- Recibir un Result<T, E>.
- Si success es true:
    devolver data.
- Si success es false:
    devolver undefined.

El retorno debe mantener correctamente el tipo T.


Ejemplo:

const user = getResultValue(successfulUserResult);

TypeScript debe inferir:

User | undefined


--------------------------------------------------
8. FUNCIÓN getResultError
--------------------------------------------------

Crea otra función genérica:

getResultError

Debe:

- Recibir un Result<T, E>.
- Si success es false:
    devolver error.
- Si success es true:
    devolver undefined.

El retorno debe mantener correctamente el tipo E.


Ejemplo:

const error = getResultError(failedUserResult);

TypeScript debe inferir:

ApiError | undefined


--------------------------------------------------
PRUEBAS
--------------------------------------------------

const userData = getResultValue(successfulUserResult);
const successError = getResultError(successfulUserResult);

const failedData = getResultValue(failedUserResult);
const failedError = getResultError(failedUserResult);

console.log(userData);
console.log(successError);
console.log(failedData);
console.log(failedError);



Resultados esperados:

{ id: 1, name: "Marc" }

undefined

undefined

{ code: 404, message: "User not found" }



--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- SuccessResult debe ser genérica.
- ErrorResult debe ser genérica.
- Result debe recibir DOS generics.
- No uses any.
- No uses unknown.
- No uses as.
- No uses overloads.
- Usa success para hacer narrowing.
- Los tipos de retorno deben escribirse explícitamente.

Quiero que TypeScript mantenga estas relaciones:

Result<User, ApiError>

success:
    data -> User

error:
    error -> ApiError


Y las funciones:

getResultValue(...)
    -> T | undefined

getResultError(...)
    -> E | undefined
*/

export {};

interface SuccessResult<T> {
  success: true;
  data: T;
}

interface ErrorResult<E> {
  success: false;
  error: E;
}

type Result<T, E> = SuccessResult<T> | ErrorResult<E>;

interface User {
  id: number;
  name: string;
}

interface ApiError {
  code: number;
  message: string;
}

const successfulUserResult: Result<User, ApiError> = {
  success: true,
  data: {
    id: 1,
    name: "Marc",
  },
};

const failedUserResult: Result<User, ApiError> = {
  success: false,
  error: {
    code: 404,
    message: "User not found",
  },
};

const userData = getResultValue(successfulUserResult);
const successError = getResultError(successfulUserResult);

const failedData = getResultValue(failedUserResult);
const failedError = getResultError(failedUserResult);

function getResultValue<T, E>(object: Result<T, E>): T | undefined {
  if (object.success === false) {
    return undefined;
  }
  return object.data;
}

function getResultError<T, E>(object: Result<T, E>): E | undefined {
  if (object.success === true) {
    return undefined;
  }
  return object.error;
}

console.log(userData);
console.log(successError);
console.log(failedData);
console.log(failedError);
