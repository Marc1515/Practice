import { memo, useMemo, useState } from "react";

interface NumberListProps {
  numbers: number[];
}

const NumberList = memo(function NumberList({ numbers }: NumberListProps) {
  console.log("NumberList render");

  return (
    <div>
      <p>Numbers: {numbers.join(" ")}</p>
    </div>
  );
});

export default function MemoizedList() {
  const [count, setCount] = useState(0);
  const numbers = useMemo(() => [1, 2, 3, 4, 5], []);

  console.log("Parent render");

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increase</button>
      <NumberList numbers={numbers} />
    </div>
  );
}

/**
 * Explicación:
 *
 * `MemoizedList` utiliza `useMemo` junto con `React.memo` para mantener estable
 * la referencia de un array y evitar renders innecesarios del componente hijo.
 *
 * `NumberList` está envuelto con:
 *
 * memo(...)
 *
 * Esto permite que React evite volver a renderizar el componente si sus props
 * siguen siendo iguales.
 *
 * Inicialmente, si el array se declara directamente dentro del componente:
 *
 * const numbers = [1, 2, 3, 4, 5];
 *
 * se crea un array nuevo en cada render.
 *
 * Aunque el contenido sea exactamente el mismo:
 *
 * [1, 2, 3, 4, 5]
 *
 * la referencia es diferente.
 *
 * Conceptualmente:
 *
 * primer render:
 * numbers = array A
 *
 * segundo render:
 * numbers = array B
 *
 * arrayA !== arrayB
 *
 * Como `NumberList` recibe `numbers` como prop, `React.memo` detecta una nueva
 * referencia y vuelve a renderizar el hijo.
 *
 * Con:
 *
 * const numbers = useMemo(() => [1, 2, 3, 4, 5], []);
 *
 * React crea el array inicialmente y conserva su referencia entre renders.
 *
 * El array de dependencias está vacío porque el valor no depende de ningún
 * estado ni prop del componente.
 *
 * Cuando cambia `count`:
 *
 * count cambia
 * ↓
 * MemoizedList vuelve a renderizar
 * ↓
 * useMemo reutiliza el mismo array
 * ↓
 * la referencia de numbers no cambia
 * ↓
 * React.memo compara las props de NumberList
 * ↓
 * numbers sigue siendo la misma referencia
 * ↓
 * NumberList no necesita volver a renderizar
 *
 * Este ejercicio demuestra que objetos y arrays se comparan por referencia.
 *
 * `useMemo` puede utilizarse para mantener estable la referencia de un valor
 * calculado cuando esa estabilidad tiene una utilidad real, por ejemplo al
 * pasarlo como prop a un componente memoizado.
 *
 * Sin embargo, no debemos utilizar `useMemo` automáticamente para todos los
 * arrays u objetos.
 *
 * En este ejemplo concreto, como el array es completamente constante, en una
 * aplicación real también podría declararse fuera del componente:
 *
 * const numbers = [1, 2, 3, 4, 5];
 *
 * Esto mantendría igualmente una referencia estable sin necesidad de
 * `useMemo`.
 *
 * Time Complexity:
 *
 * O(1)
 *
 * El array tiene un tamaño fijo y, cuando cambia únicamente `count`, `useMemo`
 * reutiliza la referencia existente.
 *
 * La operación `join(" ")` recorre los elementos del array, por lo que en un
 * caso general con `n` elementos tendría una complejidad O(n).
 *
 * Space Complexity:
 *
 * O(n)
 *
 * Se mantiene en memoria un array con `n` elementos cuya referencia es
 * reutilizada entre renders.
 */
