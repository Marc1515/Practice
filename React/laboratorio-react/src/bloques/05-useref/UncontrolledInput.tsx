import { useRef, useState } from "react";

export default function UncontrolledInput() {
  const [message, setMessage] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <input type="text" ref={inputRef} />
      <button onClick={() => setMessage(inputRef.current?.value ?? "")}>
        Show value
      </button>
      <p>Value: {message}</p>
    </div>
  );
}

/**
 * Explicación:
 *
 * `UncontrolledInput` utiliza `useRef` para acceder directamente al valor de
 * un elemento `<input>` del DOM sin guardar ese valor en un estado de React.
 *
 * La referencia se crea con:
 *
 * const inputRef = useRef<HTMLInputElement>(null);
 *
 * `HTMLInputElement` indica que la ref apuntará a un elemento `<input>`.
 *
 * La referencia se conecta al elemento mediante:
 *
 * ref={inputRef}
 *
 * En este caso el input es no controlado porque no utiliza:
 *
 * value={...}
 *
 * ni:
 *
 * onChange={...}
 *
 * El valor escrito por el usuario permanece directamente en el DOM.
 *
 * Cuando el usuario pulsa el botón, se accede al contenido actual del input
 * mediante:
 *
 * inputRef.current?.value
 *
 * `.current` contiene la referencia al elemento real del DOM.
 *
 * `.value` contiene el texto actual del input.
 *
 * Como `inputRef.current` puede ser `null`, se utiliza optional chaining:
 *
 * inputRef.current?.value
 *
 * Además se utiliza:
 *
 * ?? ""
 *
 * para garantizar que `setMessage` siempre reciba un `string`.
 *
 * El valor leído se guarda en el estado `message`:
 *
 * setMessage(inputRef.current?.value ?? "");
 *
 * `message` sí utiliza `useState` porque su valor aparece en la interfaz y
 * necesitamos que React vuelva a renderizar cuando cambie.
 *
 * Flujo:
 *
 * usuario escribe en el input
 * ↓
 * el valor se mantiene directamente en el DOM
 * ↓
 * no se produce ningún cambio de estado
 * ↓
 * usuario pulsa "Show value"
 * ↓
 * se lee inputRef.current.value
 * ↓
 * setMessage(...)
 * ↓
 * message cambia
 * ↓
 * React vuelve a renderizar
 * ↓
 * se muestra el valor en pantalla
 *
 * Este ejercicio muestra la diferencia entre inputs controlados y no
 * controlados.
 *
 * Un input controlado utiliza estado para mantener sincronizado su valor con
 * React.
 *
 * Un input no controlado mantiene su valor directamente en el DOM y puede
 * accederse a él mediante una ref cuando sea necesario.
 *
 * Time Complexity:
 * O(1)
 *
 * Al pulsar el botón se accede directamente a un único elemento del DOM y se
 * realiza una única actualización de estado.
 *
 * Space Complexity:
 * O(1)
 *
 * El componente mantiene una única referencia al input y un único estado de
 * tipo `string`, por lo que el espacio utilizado es constante.
 */
