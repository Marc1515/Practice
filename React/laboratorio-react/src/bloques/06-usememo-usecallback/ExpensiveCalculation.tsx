import { useMemo, useState } from "react";

function slowCalculation(number: number): number {
  console.log("Calculating...");

  return number;
}

export default function ExpensiveCalculation() {
  const [number, setNumber] = useState(1);
  const [count, setCount] = useState(0);

  const result = useMemo(() => slowCalculation(number), [number]);

  return (
    <div>
      <p>Number: {number}</p>
      <button onClick={() => setNumber((prev) => prev + 1)}>Increment</button>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <p>Result: {result}</p>
    </div>
  );
}

/**
 * Explicación:
 *
 * `ExpensiveCalculation` utiliza `useMemo` para memorizar el resultado de
 * `slowCalculation(number)` y evitar recalcularlo cuando cambian estados que
 * no afectan a ese resultado.
 *
 * El componente tiene dos estados:
 *
 * `number` participa directamente en el cálculo.
 *
 * `count` es un estado independiente que también provoca renders, pero no
 * afecta al resultado de `slowCalculation`.
 *
 * Sin `useMemo`, esta línea:
 *
 * const result = slowCalculation(number);
 *
 * se ejecutaría en cada render del componente.
 *
 * Eso significa que al modificar `count`, `slowCalculation(number)` volvería a
 * ejecutarse aunque `number` siguiera teniendo exactamente el mismo valor.
 *
 * Con `useMemo`:
 *
 * const result = useMemo(() => slowCalculation(number), [number]);
 *
 * React guarda el resultado calculado y lo reutiliza mientras `number` no
 * cambie.
 *
 * La dependencia correcta es:
 *
 * [number]
 *
 * porque `number` es el valor que utiliza el cálculo.
 *
 * `count` no debe aparecer en las dependencias porque no participa en
 * `slowCalculation`.
 *
 * Flujo al incrementar `count`:
 *
 * count cambia
 * ↓
 * React vuelve a renderizar el componente
 * ↓
 * number no ha cambiado
 * ↓
 * useMemo reutiliza el resultado anterior
 * ↓
 * slowCalculation no se vuelve a ejecutar
 *
 * Flujo al incrementar `number`:
 *
 * number cambia
 * ↓
 * React vuelve a renderizar
 * ↓
 * useMemo detecta que una dependencia ha cambiado
 * ↓
 * slowCalculation(number) se ejecuta otra vez
 * ↓
 * se guarda el nuevo resultado
 *
 * La regla importante es que el array de dependencias debe incluir los valores
 * utilizados dentro del cálculo memoizado que pueden cambiar entre renders.
 *
 * Usar una dependencia incorrecta puede provocar resultados desactualizados.
 *
 * Por ejemplo, si se utilizara `[count]`, cambiar `number` no recalcularía el
 * resultado aunque el cálculo dependiera de él.
 *
 * `useMemo` debe utilizarse como una optimización, no como una parte necesaria
 * para que la lógica del componente sea correcta.
 *
 * En este ejercicio `slowCalculation` es muy simple y realmente no necesita
 * memoización. El `console.log` permite observar claramente cuándo se ejecuta
 * el cálculo.
 *
 * En una aplicación real tendría más sentido con cálculos costosos, listas
 * grandes o transformaciones que no queremos repetir en renders no
 * relacionados.
 *
 * Time Complexity:
 *
 * Si cambia `number`, la complejidad depende de `slowCalculation`.
 *
 * En la implementación actual:
 *
 * O(1)
 *
 * porque la función simplemente devuelve el número recibido.
 *
 * Si cambia únicamente `count`, `useMemo` reutiliza el resultado anterior y no
 * vuelve a ejecutar `slowCalculation`, por lo que recuperar el valor memoizado
 * se considera O(1).
 *
 * Space Complexity:
 *
 * O(1)
 *
 * `useMemo` conserva un único resultado numérico y el componente mantiene dos
 * estados numéricos, por lo que el espacio utilizado es constante.
 */
