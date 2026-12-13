import { useReducer } from "react";

interface FormState {
  name: string;
  email: string;
  submitted: boolean;
}

const initialState: FormState = {
  name: "",
  email: "",
  submitted: false,
};

type Action =
  | { type: "set_name"; payload: string }
  | { type: "set_email"; payload: string }
  | { type: "submit" }
  | { type: "reset" };

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "set_name":
      return {
        ...state,
        name: action.payload,
      };
    case "set_email":
      return {
        ...state,
        email: action.payload,
      };
    case "submit":
      return {
        ...state,
        submitted: true,
      };

    case "reset":
      return {
        ...initialState,
      };
  }
}

export default function ReducerForm() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Submitted: {state.submitted ? "true" : "false"}</p>
      <input
        type="text"
        placeholder="Name..."
        value={state.name}
        onChange={(event) =>
          dispatch({ type: "set_name", payload: event.target.value })
        }
      />
      <input
        type="text"
        placeholder="Email..."
        value={state.email}
        onChange={(event) =>
          dispatch({ type: "set_email", payload: event.target.value })
        }
      />

      <button onClick={() => dispatch({ type: "submit" })}>Submit</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

/**
 * Explicación:
 *
 * `ReducerForm` utiliza `useReducer` para gestionar un estado compuesto por
 * varias propiedades relacionadas:
 *
 * name
 * email
 * submitted
 *
 * El estado se define mediante:
 *
 * interface FormState {
 *   name: string;
 *   email: string;
 *   submitted: boolean;
 * }
 *
 * Todas las propiedades forman parte de un único estado gestionado por el
 * reducer.
 *
 * Las posibles acciones están definidas mediante una discriminated union:
 *
 * { type: "set_name"; payload: string }
 * { type: "set_email"; payload: string }
 * { type: "submit" }
 * { type: "reset" }
 *
 * Las acciones `set_name` y `set_email` necesitan un `payload` porque deben
 * transportar el nuevo valor introducido por el usuario.
 *
 * El reducer recibe:
 *
 * state
 * action
 *
 * y devuelve un nuevo estado dependiendo de `action.type`.
 *
 * Para actualizar una propiedad se utiliza spread:
 *
 * return {
 *   ...state,
 *   name: action.payload,
 * };
 *
 * Esto mantiene las demás propiedades del estado y crea un nuevo objeto en
 * lugar de modificar directamente el estado existente.
 *
 * No se debe hacer:
 *
 * state.name = action.payload;
 *
 * porque los estados de React deben actualizarse de forma inmutable.
 *
 * Cuando cambia el input de `name`:
 *
 * usuario escribe
 * ↓
 * onChange
 * ↓
 * dispatch({ type: "set_name", payload: event.target.value })
 * ↓
 * reducer recibe la acción
 * ↓
 * devuelve un nuevo estado con el nuevo name
 * ↓
 * React vuelve a renderizar
 *
 * El mismo proceso ocurre con `email`.
 *
 * La acción:
 *
 * dispatch({ type: "submit" })
 *
 * cambia `submitted` a `true`.
 *
 * La acción:
 *
 * dispatch({ type: "reset" })
 *
 * devuelve nuevamente:
 *
 * initialState
 *
 * restaurando todos los valores iniciales del formulario.
 *
 * El booleano `submitted` se transforma en texto mediante un ternario:
 *
 * state.submitted ? "true" : "false"
 *
 * porque React no muestra directamente los valores booleanos dentro del JSX.
 *
 * Este ejercicio muestra un caso donde `useReducer` puede resultar más claro
 * que utilizar varios `useState`, ya que todas las transiciones relacionadas
 * con el formulario quedan centralizadas en una única función.
 *
 * Time Complexity:
 *
 * O(1)
 *
 * Cada acción actualiza un número fijo de propiedades y no depende del tamaño
 * de ninguna colección.
 *
 * Space Complexity:
 *
 * O(1)
 *
 * Cada actualización crea un nuevo objeto `FormState` con un número fijo de
 * propiedades, por lo que el espacio utilizado es constante.
 */
