import { useEffect, useRef, useState } from "react";

export default function PreviousValue() {
  const [count, setCount] = useState<number>(0);
  const previousCount = useRef<number | null>(null);

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {previousCount.current}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  );
}

/**
 * Explicación:
 *
 * `PreviousValue` utiliza `useState`, `useRef` y `useEffect` para mostrar el
 * valor actual de un contador y conservar también su valor anterior.
 *
 * `count` representa el valor actual:
 *
 * const [count, setCount] = useState<number>(0);
 *
 * `previousCount` es una referencia que permite conservar un valor entre
 * renders sin provocar un nuevo render cuando cambia:
 *
 * const previousCount = useRef<number | null>(null);
 *
 * El valor inicial es `null` porque al principio todavía no existe un valor
 * anterior.
 *
 * El `useEffect` se ejecuta cada vez que cambia `count`:
 *
 * useEffect(() => {
 *   previousCount.current = count;
 * }, [count]);
 *
 * La clave está en que `useEffect` se ejecuta después del render.
 *
 * Durante el render, `count` ya contiene el valor nuevo, mientras que
 * `previousCount.current` todavía conserva el valor del render anterior.
 *
 * Después de pintar la interfaz, el efecto actualiza:
 *
 * previousCount.current = count;
 *
 * Ese nuevo valor queda preparado para el siguiente render.
 *
 * Flujo:
 *
 * estado inicial:
 * count = 0
 * previousCount.current = null
 *
 * primer render:
 * Current: 0
 * Previous: null
 *
 * después del render:
 * previousCount.current = 0
 *
 * usuario pulsa Increment
 * ↓
 * count pasa a 1
 * ↓
 * nuevo render
 * ↓
 * Current: 1
 * Previous: 0
 * ↓
 * después del render
 * ↓
 * previousCount.current = 1
 *
 * En el siguiente clic:
 *
 * Current: 2
 * Previous: 1
 *
 * `useState` se utiliza para `count` porque ese valor forma parte de la
 * interfaz y sus cambios deben provocar nuevos renders.
 *
 * `useRef` se utiliza para `previousCount` porque necesitamos conservar el
 * valor entre renders, pero actualizarlo no debe provocar otro render.
 *
 * Este patrón es útil cuando necesitamos comparar el valor actual con el valor
 * anterior de un estado o de una prop.
 *
 * Time Complexity:
 * O(1)
 *
 * Cada clic realiza una actualización de estado y el efecto realiza una única
 * asignación a `previousCount.current`.
 *
 * Space Complexity:
 * O(1)
 *
 * El componente mantiene un único estado numérico y una única referencia con
 * el valor anterior, por lo que el espacio utilizado es constante.
 */
