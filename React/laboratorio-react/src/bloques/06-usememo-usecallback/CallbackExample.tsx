import { memo, useCallback, useState } from "react";

interface ChildButtonProps {
  onClick: () => void;
}

const ChildButton = memo(function ChildButton({ onClick }: ChildButtonProps) {
  console.log("Child render");

  return (
    <div>
      <button onClick={onClick}>Click</button>
    </div>
  );
});

export default function CallbackExample() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Hello");

  const handleClick = useCallback(
    function handleClick() {
      console.log(message);
    },
    [message],
  );
  console.log("Parent render");

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increase</button>
      <p>Message: {message}</p>
      <button onClick={() => setMessage(message === "Hello" ? "Bye" : "Hello")}>
        Change Message
      </button>
      <ChildButton onClick={handleClick} />
    </div>
  );
}

/**
 * Explicación:
 *
 * `CallbackExample` utiliza `React.memo` y `useCallback` para evitar renders
 * innecesarios de un componente hijo cuando sus props no han cambiado.
 *
 * `ChildButton` está envuelto con:
 *
 * memo(...)
 *
 * `React.memo` compara las props recibidas por el componente.
 *
 * Si las props mantienen la misma referencia entre renders, React puede evitar
 * volver a renderizar `ChildButton`.
 *
 * El problema es que una función declarada dentro de un componente se crea de
 * nuevo cada vez que ese componente renderiza.
 *
 * Sin `useCallback`:
 *
 * function handleClick() {
 *   console.log(message);
 * }
 *
 * cada render crea una nueva referencia de función.
 *
 * Conceptualmente:
 *
 * primer render:
 * handleClick = función A
 *
 * segundo render:
 * handleClick = función B
 *
 * A !== B
 *
 * Aunque ambas funciones tengan exactamente el mismo código, JavaScript las
 * considera referencias diferentes.
 *
 * Como `ChildButton` recibe:
 *
 * onClick={handleClick}
 *
 * `React.memo` detectaría que la prop `onClick` ha cambiado y volvería a
 * renderizar el hijo.
 *
 * `useCallback` permite conservar la misma referencia de función mientras sus
 * dependencias no cambien:
 *
 * const handleClick = useCallback(
 *   function handleClick() {
 *     console.log(message);
 *   },
 *   [message],
 * );
 *
 * La dependencia es `message` porque esa variable se utiliza dentro de la
 * función.
 *
 * Si cambia únicamente `count`:
 *
 * count cambia
 * ↓
 * CallbackExample vuelve a renderizar
 * ↓
 * message no ha cambiado
 * ↓
 * useCallback reutiliza la misma referencia de handleClick
 * ↓
 * ChildButton recibe la misma prop onClick
 * ↓
 * React.memo evita el render del hijo
 *
 * Si cambia `message`:
 *
 * message cambia
 * ↓
 * CallbackExample vuelve a renderizar
 * ↓
 * cambia una dependencia de useCallback
 * ↓
 * se crea una nueva referencia de handleClick
 * ↓
 * ChildButton recibe una prop diferente
 * ↓
 * React.memo vuelve a renderizar el hijo
 *
 * La diferencia principal entre `useMemo` y `useCallback` es:
 *
 * `useMemo` memoriza un valor calculado.
 *
 * `useCallback` memoriza una referencia de función.
 *
 * `useCallback` por sí solo no evita que un componente hijo renderice.
 *
 * En este ejercicio resulta útil porque el hijo está envuelto con `React.memo`
 * y recibe la función memoizada como prop.
 *
 * Por eso no conviene utilizar `useCallback` en todas las funciones de un
 * componente. Debe utilizarse cuando mantener estable la referencia de una
 * función aporta un beneficio real.
 *
 * Time Complexity:
 *
 * O(1)
 *
 * En este ejercicio las operaciones realizadas por los callbacks y las
 * comparaciones de props son constantes.
 *
 * Space Complexity:
 *
 * O(1)
 *
 * El componente mantiene dos estados y una referencia memoizada a la función
 * `handleClick`, por lo que el espacio utilizado es constante.
 */
