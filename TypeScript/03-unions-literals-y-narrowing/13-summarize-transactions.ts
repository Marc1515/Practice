/*
Ejercicio 13 — summarizeTransactions

Tenemos un historial con distintos tipos de transacciones.

Crea tres types:

Purchase:
- type: "purchase"
- product: string
- amount: number

Refund:
- type: "refund"
- product: string
- amount: number
- reason: string

Transfer:
- type: "transfer"
- amount: number
- destination: string


Después crea:

Transaction:
- debe ser la unión de Purchase, Refund y Transfer


También crea un type llamado TransactionSummary con:

- purchases: number
- refunds: number
- transfers: number
- balance: number


Crea una función llamada summarizeTransactions.

La función debe:

- Recibir Transaction[].
- Devolver TransactionSummary.
- Recorrer todas las transacciones.
- Hacer narrowing dependiendo del tipo de cada transacción.


Reglas:

Purchase:
- aumenta purchases en 1
- suma amount al balance

Refund:
- aumenta refunds en 1
- RESTA amount del balance

Transfer:
- aumenta transfers en 1
- RESTA amount del balance


Ejemplo:

Purchase de 100
balance = 100

Purchase de 50
balance = 150

Refund de 20
balance = 130

Transfer de 30
balance = 100


Importante:
- Debes crear tú todos los types.
- Usa una discriminated union.
- Usa reduce.
- El retorno debe estar tipado explícitamente.
- No uses any.
- No necesitas usar product, reason o destination para calcular el resultado,
  pero esas propiedades deben existir correctamente en sus respectivos types.
*/

export {};

type Purchase = {
  type: "purchase";
  product: string;
  amount: number;
};

type Refund = {
  type: "refund";
  product: string;
  amount: number;
  reason: string;
};

type Transfer = {
  type: "transfer";
  amount: number;
  destination: string;
};

type Transaction = Purchase | Refund | Transfer;

type TransactionSummary = {
  purchases: number;
  refunds: number;
  transfers: number;
  balance: number;
};

const transactions: Transaction[] = [
  {
    type: "purchase",
    product: "Keyboard",
    amount: 100,
  },
  {
    type: "purchase",
    product: "Mouse",
    amount: 50,
  },
  {
    type: "refund",
    product: "Keyboard",
    amount: 20,
    reason: "Damaged",
  },
  {
    type: "transfer",
    amount: 30,
    destination: "Savings account",
  },
];

function summarizeTransactions(
  transactions: Transaction[],
): TransactionSummary {
  return transactions.reduce(
    (acc, transaction) => {
      switch (transaction.type) {
        case "purchase":
          return {
            purchases: acc.purchases + 1,
            refunds: acc.refunds,
            transfers: acc.transfers,
            balance: acc.balance + transaction.amount,
          };

        case "refund":
          return {
            purchases: acc.purchases,
            refunds: acc.refunds + 1,
            transfers: acc.transfers,
            balance: acc.balance - transaction.amount,
          };
        case "transfer":
          return {
            purchases: acc.purchases,
            refunds: acc.refunds,
            transfers: acc.transfers + 1,
            balance: acc.balance - transaction.amount,
          };
      }
    },
    { purchases: 0, refunds: 0, transfers: 0, balance: 0 },
  );
}

console.log(summarizeTransactions(transactions));

// Resultado esperado:
// {
//   purchases: 2,
//   refunds: 1,
//   transfers: 1,
//   balance: 100
// }

/*
Explanation:
The Transaction type is a discriminated union composed of:

Purchase | Refund | Transfer

Each transaction has a common property called type with a different
literal value:

"purchase"
"refund"
"transfer"

The TransactionSummary type defines the structure of the final result:

- purchases: total number of purchases
- refunds: total number of refunds
- transfers: total number of transfers
- balance: resulting balance after processing all transactions

The summarizeTransactions function receives an array of Transaction
objects and explicitly returns a TransactionSummary.

The reduce method starts with this accumulator:

{
  purchases: 0,
  refunds: 0,
  transfers: 0,
  balance: 0
}

For each transaction, the switch statement checks transaction.type.

If the transaction is a purchase:
- purchases increases by 1
- amount is added to balance

If the transaction is a refund:
- refunds increases by 1
- amount is subtracted from balance

If the transaction is a transfer:
- transfers increases by 1
- amount is subtracted from balance

Because transaction.type is the discriminator, TypeScript automatically
narrows transaction to the correct type inside each case.

A new accumulator object is returned on every iteration instead of
modifying the previous accumulator directly.

Time Complexity: O(n)
The reduce method processes every transaction once, where n is the number
of transactions.

Space Complexity: O(1) auxiliary space
The size of the accumulator is always fixed and does not grow with the
number of transactions.

Although a new accumulator object is created during each iteration,
only a constant-sized accumulator is needed at any given moment.
*/
