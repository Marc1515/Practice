import { useMemo, useState } from "react";

const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function FilteredNumbers() {
  const [showEven, setShowEven] = useState<boolean>(false);
  const [count, setCount] = useState<number>(0);

  const filteredNumbers = useMemo(() => {
    console.log("Filtering numbers");
    return showEven ? numbers.filter((number) => number % 2 === 0) : numbers;
  }, [showEven]);

  console.log("Render");
  return (
    <div>
      <p>Numbers: {filteredNumbers.join(" ")}</p>
      <button onClick={() => setShowEven((prev) => !prev)}>Switch them</button>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  );
}

/**
 * Explicación:
 *
 * `FilteredNumbers` utiliza `useMemo` para memorizar el resultado de un cálculo
 * derivado y evitar repetirlo en renders donde sus dependencias no han cambiado.
 *
 * El array `numbers` está declarado fuera del componente:
 *
 * const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
 *
 * Esto hace que mantenga la misma referencia entre renders y evita crear un
 * nuevo array cada vez que `FilteredNumbers` se ejecuta.
 *
 * El componente tiene dos estados independientes:
 *
 * `showEven` controla si deben mostrarse todos los números o solamente los pares.
 *
 * `count` es un estado independiente que sirve para provocar otros renders y
 * comprobar cómo funciona la memoización.
 *
 * `filteredNumbers` se calcula mediante `useMemo`.
 *
 * `useMemo` ejecuta el callback inicialmente y guarda el valor devuelto.
 *
 * En renders posteriores React compara las dependencias:
 *
 * [showEven]
 *
 * Si `showEven` no ha cambiado, React reutiliza el resultado memorizado sin
 * volver a ejecutar el callback.
 *
 * Al pulsar el botón que incrementa `count`:
 *
 * count cambia
 * ↓
 * React vuelve a renderizar el componente
 * ↓
 * showEven no ha cambiado
 * ↓
 * useMemo reutiliza filteredNumbers
 * ↓
 * no se vuelve a ejecutar el filtro
 *
 * En cambio, al pulsar "Switch them":
 *
 * showEven cambia
 * ↓
 * React vuelve a renderizar
 * ↓
 * la dependencia de useMemo ha cambiado
 * ↓
 * se ejecuta otra vez el callback
 * ↓
 * se calcula un nuevo filteredNumbers
 *
 * La diferencia principal respecto a calcular directamente durante el render
 * es que `useMemo` permite evitar repetir un cálculo cuando sus dependencias no
 * han cambiado.
 *
 * Sin `useMemo`, el cálculo derivado se ejecutaría cada vez que el componente
 * renderizara, incluso si el render fue provocado por un estado independiente
 * como `count`.
 *
 * Es importante recordar que `useMemo` es una herramienta de optimización.
 *
 * No debería utilizarse para cada cálculo pequeño. En este ejercicio, filtrar
 * únicamente diez números es tan barato que realmente no necesita memoización.
 * Se utiliza para aprender el comportamiento del hook.
 *
 * `useMemo` resulta más útil cuando el cálculo es suficientemente costoso o se
 * ejecuta sobre una cantidad grande de datos y existen renders frecuentes que
 * no deberían volver a calcularlo.
 *
 * Time Complexity:
 *
 * Cuando `showEven` cambia y se ejecuta el filtro:
 *
 * O(n)
 *
 * porque `filter()` debe recorrer el array completo.
 *
 * Cuando cambia únicamente `count`, el valor memoizado puede reutilizarse y el
 * cálculo de `filteredNumbers` no vuelve a ejecutarse.
 *
 * `join(" ")` sigue recorriendo los elementos mostrados durante el render, por
 * lo que esa parte tiene un coste O(n).
 *
 * Space Complexity:
 *
 * O(n)
 *
 * Cuando se filtran los números, `filter()` crea un nuevo array con los elementos
 * encontrados y `useMemo` conserva la referencia a ese resultado mientras sus
 * dependencias no cambien.
 */
