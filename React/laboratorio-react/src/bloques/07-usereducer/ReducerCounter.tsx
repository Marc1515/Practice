import { useReducer } from "react";

type Action = { type: "increment" } | { type: "decrement" } | { type: "reset" };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "increment":
      return state + 1;

    case "decrement":
      return state - 1;

    case "reset":
      return 0;
  }
}

export default function ReducerCounter() {
  const initialState = 0;

  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <p>Counter: {state}</p>
      <button onClick={() => dispatch({ type: "increment" })}>Increase</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrease</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

/**
 * Explicación:
 *
 * `ReducerCounter` utiliza `useReducer` para gestionar un contador mediante
 * acciones en lugar de actualizar el estado directamente con `useState`.
 *
 * El tipo `Action` define todas las acciones válidas:
 *
 * { type: "increment" }
 * { type: "decrement" }
 * { type: "reset" }
 *
 * Esto permite que TypeScript controle qué acciones pueden enviarse al reducer.
 *
 * La función `reducer` recibe dos argumentos:
 *
 * `state`: el estado actual.
 * `action`: la acción que indica qué cambio queremos realizar.
 *
 * El reducer no modifica directamente el estado recibido.
 *
 * En su lugar, devuelve un nuevo estado:
 *
 * "increment" → state + 1
 * "decrement" → state - 1
 * "reset" → 0
 *
 * `useReducer` se inicializa con:
 *
 * const [state, dispatch] = useReducer(reducer, initialState);
 *
 * `state` contiene el estado actual.
 *
 * `dispatch` permite enviar acciones al reducer.
 *
 * Por ejemplo:
 *
 * dispatch({ type: "increment" });
 *
 * Flujo:
 *
 * usuario pulsa Increase
 * ↓
 * dispatch({ type: "increment" })
 * ↓
 * React ejecuta reducer(state, action)
 * ↓
 * el reducer devuelve state + 1
 * ↓
 * React guarda el nuevo estado
 * ↓
 * el componente vuelve a renderizar
 *
 * La principal diferencia respecto a `useState` es que con `useReducer`
 * centralizamos la lógica de actualización del estado en una función reducer.
 *
 * `useReducer` resulta útil cuando un mismo estado tiene varias transiciones
 * relacionadas o cuando la lógica de actualización empieza a ser más compleja.
 *
 * Para estados simples, `useState` suele ser más directo.
 *
 * Time Complexity:
 *
 * O(1)
 *
 * Cada acción realiza una operación constante sobre un único número.
 *
 * Space Complexity:
 *
 * O(1)
 *
 * El componente mantiene un único estado numérico y las acciones no crean
 * estructuras cuyo tamaño crezca con la entrada.
 */
