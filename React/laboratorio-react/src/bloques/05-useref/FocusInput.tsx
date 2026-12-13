import { useRef } from "react";

export default function FocusInput() {
  const input = useRef<HTMLInputElement>(null);

  function handleFocus() {
    input.current?.focus();
  }

  return (
    <div>
      <input type="text" ref={input} />
      <button onClick={handleFocus}>Focus input</button>
    </div>
  );
}

/**
 * Explicación:
 *
 * `FocusInput` utiliza `useRef` para obtener una referencia directa a un
 * elemento `<input>` del DOM.
 *
 * La referencia se crea con:
 *
 * const input = useRef<HTMLInputElement>(null);
 *
 * `HTMLInputElement` indica a TypeScript que la referencia apuntará a un
 * elemento `<input>`.
 *
 * El valor inicial es `null` porque durante el primer render el elemento del
 * DOM todavía no ha sido montado.
 *
 * La referencia se conecta al input mediante:
 *
 * ref={input}
 *
 * Después de que React monte el elemento, `input.current` pasa a contener la
 * referencia al `<input>` real del DOM.
 *
 * La función `handleFocus` utiliza:
 *
 * input.current?.focus();
 *
 * `.current` permite acceder al elemento referenciado.
 *
 * El operador `?.` evita intentar ejecutar `focus()` si `current` todavía es
 * `null`.
 *
 * Cuando el usuario pulsa el botón:
 *
 * usuario pulsa "Focus input"
 * ↓
 * se ejecuta handleFocus
 * ↓
 * input.current obtiene el elemento input
 * ↓
 * se ejecuta focus()
 * ↓
 * el cursor se coloca dentro del input
 *
 * En este caso no es necesario utilizar `useState` porque cambiar el foco de
 * un elemento no requiere modificar información que deba provocar un nuevo
 * render del componente.
 *
 * Una diferencia importante entre `useRef` y `useState` es que modificar una
 * referencia no provoca un nuevo render.
 *
 * Time Complexity:
 * O(1)
 *
 * Al pulsar el botón se accede directamente a un único elemento del DOM y se
 * ejecuta `focus()`.
 *
 * Space Complexity:
 * O(1)
 *
 * El componente mantiene una única referencia al elemento input, por lo que
 * el espacio utilizado es constante.
 */
