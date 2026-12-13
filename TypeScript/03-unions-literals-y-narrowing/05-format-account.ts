/*
Ejercicio 5 — formatAccount

Crea un type llamado PersonalAccount con estas propiedades:

- name: string
- email: string

Crea otro type llamado BusinessAccount con estas propiedades:

- companyName: string
- taxId: string

Después crea una función llamada formatAccount.

La función debe:

- Recibir un parámetro account.
- account puede ser PersonalAccount o BusinessAccount.
- Devolver siempre un string.

Comportamiento:

Si account es PersonalAccount:
- Devuelve:
  "Personal: Marc - marc@email.com"

Si account es BusinessAccount:
- Devuelve:
  "Business: OpenTech - IE123456"

Importante:
- Debes crear tú los types.
- Usa un union type para el parámetro account.
- Usa el operador `in` para hacer narrowing.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type PersonalAccount = {
  name: string;
  email: string;
};

type BusinessAccount = {
  companyName: string;
  taxId: string;
};

type Account = PersonalAccount | BusinessAccount;

const personalAccount = {
  name: "Marc",
  email: "marc@email.com",
};

const businessAccount = {
  companyName: "OpenTech",
  taxId: "IE123456",
};

function formatAccount(account: Account): string {
  if ("name" in account) {
    return `Personal: ${account.name} - ${account.email}`;
  } else {
    return `Business: ${account.companyName} - ${account.taxId}`;
  }
}

console.log(formatAccount(personalAccount));
console.log(formatAccount(businessAccount));

// Resultado esperado:
// Personal: Marc - marc@email.com
// Business: OpenTech - IE123456

/*
Explanation:
The PersonalAccount type defines a personal account with:
- name
- email

The BusinessAccount type defines a business account with:
- companyName
- taxId

The Account type is a union:

PersonalAccount | BusinessAccount

This means that account can contain either type.

The formatAccount function receives an Account and explicitly returns a string.

The condition:

"name" in account

checks whether the property "name" exists inside the object.

If it exists, TypeScript narrows account to PersonalAccount, so these properties
can be accessed safely:

account.name
account.email

If "name" does not exist, TypeScript knows that the remaining possible type
is BusinessAccount, so these properties can be accessed safely:

account.companyName
account.taxId

This is called narrowing with the `in` operator.

Time Complexity: O(1)
The function performs a fixed property check and accesses a fixed number
of properties.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
