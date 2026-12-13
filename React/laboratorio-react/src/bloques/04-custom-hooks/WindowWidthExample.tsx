import useWindowWidth from "./useWindowWidth";

export default function WindowWidthExample() {
  const width = useWindowWidth();

  return (
    <div>
      <p>Window width: {width}px</p>
    </div>
  );
}

/**
 * Explicación:
 *
 * `useWindowWidth` es un custom hook que mantiene sincronizado el ancho actual
 * de la ventana del navegador con el estado de React.
 *
 * El hook utiliza `useState` para guardar inicialmente el valor de
 * `window.innerWidth`.
 *
 * La función `handleWidth` actualiza el estado cada vez que cambia el tamaño
 * de la ventana:
 *
 * setWindowWidth(window.innerWidth);
 *
 * Dentro de `useEffect` se registra un listener para el evento `"resize"`:
 *
 * window.addEventListener("resize", handleWidth);
 *
 * El array de dependencias vacío `[]` hace que el listener se registre una sola
 * vez cuando se monta el componente.
 *
 * El cleanup del `useEffect` elimina el listener cuando el componente se
 * desmonta:
 *
 * window.removeEventListener("resize", handleWidth);
 *
 * Es importante utilizar la misma referencia `handleWidth` al añadir y eliminar
 * el listener. Dos funciones diferentes, aunque tengan el mismo código, son
 * referencias distintas en JavaScript.
 *
 * Flujo:
 *
 * componente se monta
 * ↓
 * useWindowWidth() obtiene window.innerWidth
 * ↓
 * useEffect registra el listener de resize
 * ↓
 * cambia el tamaño de la ventana
 * ↓
 * se ejecuta handleWidth
 * ↓
 * setWindowWidth(window.innerWidth)
 * ↓
 * windowWidth cambia
 * ↓
 * el componente se renderiza de nuevo
 * ↓
 * se muestra el nuevo ancho
 *
 * El componente `WindowWidthExample` no necesita conocer cómo funcionan los
 * listeners ni gestionar su cleanup.
 *
 * Simplemente obtiene el valor actual mediante:
 *
 * const width = useWindowWidth();
 *
 * Esto permite separar la lógica relacionada con el navegador de la lógica
 * de presentación del componente.
 *
 * Time Complexity:
 * O(1)
 *
 * Cada evento `resize` realiza una lectura de `window.innerWidth` y una
 * actualización de estado.
 *
 * Space Complexity:
 * O(1)
 *
 * El hook mantiene un único valor numérico en el estado y un único listener,
 * por lo que el espacio utilizado es constante.
 */
