import { useMemo, useState } from "react";

const users = ["Marc", "Anna", "John", "Maria", "Peter"];

export default function SearchableUsers() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const filteredUsers = useMemo(
    () =>
      users.filter((user) => user.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  console.log("Parent Render...");

  function handleSearch(value: string) {
    setSearch(value);
  }

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(event) => handleSearch(event.target.value)}
      />
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increase</button>
      <p>Filtered user: {filteredUsers.join(" ")}</p>
    </div>
  );
}

/**
 * Explicación:
 *
 * `SearchableUsers` utiliza `useMemo` para memorizar el resultado del filtrado
 * de usuarios y evitar recalcularlo cuando cambia un estado que no afecta al
 * filtro.
 *
 * La lista `users` está declarada fuera del componente:
 *
 * const users = ["Marc", "Anna", "John", "Maria", "Peter"];
 *
 * Esto hace que mantenga la misma referencia entre renders.
 *
 * El componente tiene dos estados:
 *
 * `search` contiene el texto utilizado para filtrar los usuarios.
 *
 * `count` es un estado independiente que provoca renders pero no participa en
 * el filtrado.
 *
 * `filteredUsers` se calcula mediante:
 *
 * const filteredUsers = useMemo(
 *   () =>
 *     users.filter((user) =>
 *       user.toLowerCase().includes(search.toLowerCase()),
 *     ),
 *   [search],
 * );
 *
 * La dependencia es `search` porque es el único valor variable que afecta al
 * resultado del filtro.
 *
 * Cuando cambia `search`:
 *
 * search cambia
 * ↓
 * React vuelve a renderizar
 * ↓
 * useMemo detecta que su dependencia ha cambiado
 * ↓
 * se vuelve a ejecutar users.filter(...)
 * ↓
 * se guarda el nuevo resultado
 *
 * Cuando cambia únicamente `count`:
 *
 * count cambia
 * ↓
 * React vuelve a renderizar
 * ↓
 * search no ha cambiado
 * ↓
 * useMemo reutiliza filteredUsers
 * ↓
 * el filtro no vuelve a ejecutarse
 *
 * El filtro utiliza:
 *
 * user.toLowerCase().includes(search.toLowerCase())
 *
 * para realizar una búsqueda que no distingue entre mayúsculas y minúsculas.
 *
 * `filteredUsers` es una variable derivada porque no necesita un estado propio:
 * su valor puede calcularse a partir de `users` y `search`.
 *
 * `useMemo` no es necesario para que el componente funcione correctamente.
 * En una lista tan pequeña, el filtrado es barato y probablemente no sería
 * necesario utilizarlo en una aplicación real.
 *
 * El objetivo del ejercicio es comprender que `useMemo` permite evitar
 * recalcular un valor derivado cuando sus dependencias no han cambiado.
 *
 * Time Complexity:
 *
 * Cuando cambia `search`, el filtro recorre todos los usuarios:
 *
 * O(n)
 *
 * donde `n` es el número de usuarios.
 *
 * Cuando cambia únicamente `count`, el resultado memoizado se reutiliza y el
 * filtro no vuelve a ejecutarse.
 *
 * Space Complexity:
 *
 * O(n)
 *
 * `filter()` puede crear un nuevo array con hasta `n` usuarios y `useMemo`
 * mantiene la referencia a ese resultado mientras `search` no cambie.
 */
