/*
Ejercicio 14 — formatSupportRequest

Queremos representar diferentes tipos de solicitudes de soporte.

Crea los types necesarios para representar:


BugReport:
- type: "bug"
- severity: "low" | "high"
- details: puede ser:
    - un string
    - o un objeto con:
        message: string
        code: number


FeatureRequest:
- type: "feature"
- title: string
- priority: "normal" | "urgent"


AccountIssue:
- type: "account"
- email: string
- issue: "locked" | "password"


Después crea un type SupportRequest que sea la unión
de los tres tipos anteriores.


Crea una función llamada formatSupportRequest.

La función debe:

- Recibir un SupportRequest.
- Devolver siempre un string.


Comportamiento:


BUG REPORT

Si details es un string:

{
  type: "bug",
  severity: "high",
  details: "Application crashes"
}

Debe devolver:

"BUG [high] - Application crashes"


Si details es un objeto:

{
  type: "bug",
  severity: "low",
  details: {
    message: "Button not working",
    code: 400
  }
}

Debe devolver:

"BUG [low] - Button not working (400)"


FEATURE REQUEST

{
  type: "feature",
  title: "Dark mode",
  priority: "urgent"
}

Debe devolver:

"FEATURE [urgent] - Dark mode"


ACCOUNT ISSUE

{
  type: "account",
  email: "marc@email.com",
  issue: "locked"
}

Debe devolver:

"ACCOUNT - marc@email.com - locked"


Importante:

- Debes crear tú todos los types.
- Debes utilizar union types y literal types correctamente.
- Necesitarás hacer narrowing en más de un nivel.
- No uses any.
- El parámetro debe estar tipado.
- El retorno debe estar tipado explícitamente.
- Usa los valores reales de los objetos.
- Puedes usar if o switch; decide tú qué estructura tiene más sentido.
*/

export {};

type BugReport = {
  type: "bug";
  severity: "low" | "high";
  details: string | { message: string; code: number };
};

type FeatureRequest = {
  type: "feature";
  title: string;
  priority: "normal" | "urgent";
};

type AccountIssue = {
  type: "account";
  email: string;
  issue: "locked" | "password";
};

type SupportRequest = BugReport | FeatureRequest | AccountIssue;

function formatSupportRequest(supportRequest: SupportRequest): string {
  switch (supportRequest.type) {
    case "bug":
      if (typeof supportRequest.details === "string") {
        return `BUG [${supportRequest.severity}] - ${supportRequest.details}`;
      } else {
        return `BUG [${supportRequest.severity}] - ${supportRequest.details.message} (${supportRequest.details.code})`;
      }

    case "feature":
      return `FEATURE [${supportRequest.priority}] - ${supportRequest.title}`;

    case "account":
      return `ACCOUNT - ${supportRequest.email} - ${supportRequest.issue}`;
  }
}

const request1: SupportRequest = {
  type: "bug",
  severity: "high",
  details: "Application crashes",
};

const request2: SupportRequest = {
  type: "bug",
  severity: "low",
  details: {
    message: "Button not working",
    code: 400,
  },
};

const request3: SupportRequest = {
  type: "feature",
  title: "Dark mode",
  priority: "urgent",
};

const request4: SupportRequest = {
  type: "account",
  email: "marc@email.com",
  issue: "locked",
};

console.log(formatSupportRequest(request1));
console.log(formatSupportRequest(request2));
console.log(formatSupportRequest(request3));
console.log(formatSupportRequest(request4));

// Resultado esperado:
// BUG [high] - Application crashes
// BUG [low] - Button not working (400)
// FEATURE [urgent] - Dark mode
// ACCOUNT - marc@email.com - locked

/*
Explanation:
The SupportRequest type is a discriminated union composed of:

BugReport | FeatureRequest | AccountIssue

Each request type shares the property:

type

with a different literal value:

"bug"
"feature"
"account"

The formatSupportRequest function receives a SupportRequest and explicitly
returns a string.

The first level of narrowing happens with:

switch (supportRequest.type)

When type is "bug", TypeScript narrows supportRequest to BugReport.

BugReport has another union inside the details property:

string | { message: string; code: number }

Because details can still have two possible types, a second level of narrowing
is required.

The condition:

typeof supportRequest.details === "string"

checks whether details is a string.

If it is a string, it can be used directly.

Otherwise, TypeScript knows that details must be:

{
  message: string;
  code: number;
}

so details.message and details.code can be accessed safely.

When type is "feature", TypeScript narrows supportRequest to FeatureRequest,
so priority and title can be accessed.

When type is "account", TypeScript narrows supportRequest to AccountIssue,
so email and issue can be accessed.

This exercise demonstrates nested narrowing:
first narrowing the main union and then narrowing another union inside
one of its variants.

Time Complexity: O(1)
The function performs a fixed number of checks and accesses a fixed number
of properties.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
