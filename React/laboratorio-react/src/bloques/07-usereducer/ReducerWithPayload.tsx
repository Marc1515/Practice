import { useReducer, useState } from "react";

type Action =
  | { type: "add"; payload: number }
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset" };

function reducer(state: number, action: Action) {
  switch (action.type) {
    case "add":
      return state + action.payload;
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "reset":
      return 0;
  }
}

export default function ReducerWithPayload() {
  const [amount, setAmount] = useState(0);
  const [state, dispatch] = useReducer(reducer, 0);

  function handleSendAmount(value: number) {
    setAmount(value);
  }

  return (
    <div>
      <p>Result: {state}</p>
      <div>
        <input
          type="number"
          value={amount}
          onChange={(event) => handleSendAmount(Number(event.target.value))}
        />
        <button onClick={() => dispatch({ type: "add", payload: amount })}>
          Send Amount
        </button>
      </div>
      <button onClick={() => dispatch({ type: "increment" })}>Increment</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrement</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

/**
 * Explicación:
 *
 * `ReducerWithPayload` utiliza `useReducer` para gestionar un contador mediante
 * diferentes acciones, incluyendo una acción que transporta información
 * adicional mediante un `payload`.
 *
 * El tipo `Action` está definido como una discriminated union:
 *
 * { type: "add"; payload: number }
 * { type: "increment" }
 * { type: "decrement" }
 * { type: "reset" }
 *
 * La propiedad `type` permite identificar qué acción debe ejecutar el reducer.
 *
 * La acción `"add"` necesita además un valor adicional:
 *
 * payload: number
 *
 * El payload representa los datos necesarios para ejecutar esa acción.
 *
 * Por ejemplo:
 *
 * dispatch({ type: "add", payload: amount });
 *
 * significa:
 *
 * type → realizar la operación "add"
 * payload → cantidad que debe añadirse
 *
 * Dentro del reducer, TypeScript realiza narrowing mediante `action.type`.
 *
 * En:
 *
 * case "add":
 *
 * TypeScript sabe que `action` corresponde a:
 *
 * { type: "add"; payload: number }
 *
 * por lo que permite acceder de forma segura a:
 *
 * action.payload
 *
 * El nuevo estado se calcula con:
 *
 * return state + action.payload;
 *
 * El componente utiliza también un estado `amount` para mantener el valor
 * escrito en el input.
 *
 * Aunque el input tenga:
 *
 * type="number"
 *
 * `event.target.value` sigue siendo un `string`.
 *
 * Por eso se convierte explícitamente mediante:
 *
 * Number(event.target.value)
 *
 * antes de guardarlo como `number`.
 *
 * Flujo al utilizar "Send Amount":
 *
 * usuario escribe una cantidad
 * ↓
 * onChange obtiene event.target.value
 * ↓
 * Number(...) convierte el string a number
 * ↓
 * setAmount(...) guarda la cantidad
 * ↓
 * usuario pulsa "Send Amount"
 * ↓
 * dispatch({ type: "add", payload: amount })
 * ↓
 * reducer recibe state y action
 * ↓
 * action.type === "add"
 * ↓
 * devuelve state + action.payload
 * ↓
 * React actualiza el estado
 * ↓
 * el componente vuelve a renderizar
 *
 * `payload` resulta útil cuando una acción necesita información adicional para
 * calcular el siguiente estado.
 *
 * No todas las acciones necesitan payload.
 *
 * Por ejemplo, `"increment"`, `"decrement"` y `"reset"` contienen toda la
 * información necesaria únicamente con su `type`.
 *
 * Time Complexity:
 *
 * O(1)
 *
 * Cada acción realiza una operación constante sobre un único valor numérico.
 *
 * Space Complexity:
 *
 * O(1)
 *
 * El componente mantiene dos valores numéricos y las acciones contienen como
 * máximo un único payload numérico, por lo que el espacio utilizado es
 * constante.
 */
