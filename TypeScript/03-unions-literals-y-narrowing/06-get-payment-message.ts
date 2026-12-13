/*
Ejercicio 6 — getPaymentMessage

Crea tres types:

CardPayment:
- method: "card"
- last4: string

PaypalPayment:
- method: "paypal"
- email: string

BankTransferPayment:
- method: "bank"
- iban: string

Después crea un type Payment que sea la unión de los tres tipos anteriores.

Crea una función llamada getPaymentMessage.

La función debe:

- Recibir un parámetro payment de tipo Payment.
- Devolver siempre un string.

Comportamiento:

Si method es "card":
- Devuelve:
  "Card ending in 1234"

Si method es "paypal":
- Devuelve:
  "PayPal: marc@email.com"

Si method es "bank":
- Devuelve:
  "Bank transfer: IE12ABCD123456"

Importante:
- Debes crear tú todos los types.
- Usa una propiedad común llamada method para distinguir los tipos.
- Usa narrowing comprobando payment.method.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type CardPayment = {
  method: "card";
  last4: string;
};

type PaypalPayment = {
  method: "paypal";
  email: string;
};

type BankTransferPayment = {
  method: "bank";
  iban: string;
};

type Payment = CardPayment | PaypalPayment | BankTransferPayment;

const payment1: Payment = {
  method: "card",
  last4: "1234",
};

const payment2: Payment = {
  method: "paypal",
  email: "marc@email.com",
};

const payment3: Payment = {
  method: "bank",
  iban: "IE12ABCD123456",
};

function getPaymentMessage(payment: Payment): string {
  switch (payment.method) {
    case "card":
      return `Card ending in ${payment.last4}`;
    case "paypal":
      return `PayPal: ${payment.email}`;
    case "bank":
      return `Bank transfer: ${payment.iban}`;
  }
}

console.log(getPaymentMessage(payment1));
console.log(getPaymentMessage(payment2));
console.log(getPaymentMessage(payment3));

// Resultado esperado:
// Card ending in 1234
// PayPal: marc@email.com
// Bank transfer: IE12ABCD123456

/*
Explanation:
The Payment type is a union of three different payment types:

CardPayment | PaypalPayment | BankTransferPayment

All three types share the same property:

method

However, each type uses a different literal value:

CardPayment:
method: "card"

PaypalPayment:
method: "paypal"

BankTransferPayment:
method: "bank"

This shared literal property acts as a discriminator.

The getPaymentMessage function receives a Payment and explicitly returns a string.

The switch statement checks payment.method.

When payment.method is "card", TypeScript narrows payment to CardPayment,
so payment.last4 can be accessed safely.

When payment.method is "paypal", TypeScript narrows payment to PaypalPayment,
so payment.email can be accessed safely.

When payment.method is "bank", TypeScript narrows payment to BankTransferPayment,
so payment.iban can be accessed safely.

This pattern is called a discriminated union.

Time Complexity: O(1)
The function performs a fixed number of checks and property accesses.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
