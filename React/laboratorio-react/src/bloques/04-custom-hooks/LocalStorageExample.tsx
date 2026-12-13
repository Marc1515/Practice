import useLocalStorage from "./useLocalStorage";

export default function LocalStorageExample() {
  const [userName, setUserName] = useLocalStorage("userName", "");

  return (
    <div>
      <input
        type="text"
        value={userName}
        onChange={(event) => setUserName(event.target.value)}
      />
      <p>Username: {userName}</p>
    </div>
  );
}

/**
 * Explicación:
 *
 * `useLocalStorage` es un custom hook que permite mantener un valor sincronizado
 * entre el estado de React y `localStorage`.
 *
 * El hook recibe dos parámetros:
 *
 * - `key`: la clave utilizada para guardar el valor en `localStorage`.
 * - `initialValue`: el valor utilizado si todavía no existe nada guardado.
 *
 * Primero se intenta recuperar el valor almacenado utilizando:
 *
 * localStorage.getItem(key);
 *
 * `getItem` puede devolver un `string` o `null`.
 *
 * Por eso se utiliza el operador `??` al inicializar el estado:
 *
 * storedValue ?? initialValue
 *
 * Si existe un valor guardado, se utiliza ese valor.
 * Si `storedValue` es `null`, se utiliza `initialValue`.
 *
 * El hook devuelve una tupla similar a la de `useState`:
 *
 * [userName, setUserName]
 *
 * El primer valor contiene el estado actual y el segundo permite actualizarlo.
 *
 * El tipo del setter es:
 *
 * Dispatch<SetStateAction<string>>
 *
 * Esto permite utilizar el custom hook de una forma muy similar a `useState`:
 *
 * const [userName, setUserName] = useLocalStorage("userName", "");
 *
 * El `useEffect` se ejecuta cada vez que cambia `key` o `userName`.
 *
 * Dentro del efecto se guarda el valor actualizado:
 *
 * localStorage.setItem(key, userName);
 *
 * De esta forma, cuando el usuario modifica el input:
 *
 * Usuario escribe
 * ↓
 * onChange
 * ↓
 * setUserName(event.target.value)
 * ↓
 * userName cambia
 * ↓
 * el componente se renderiza de nuevo
 * ↓
 * useEffect detecta el cambio
 * ↓
 * localStorage.setItem guarda el nuevo valor
 *
 * Cuando la página se recarga:
 *
 * useLocalStorage se ejecuta
 * ↓
 * localStorage.getItem(key) recupera el valor guardado
 * ↓
 * ese valor se utiliza como estado inicial
 * ↓
 * el input vuelve a mostrar el mismo contenido
 *
 * `LocalStorageExample` no necesita conocer cómo se lee o se escribe en
 * `localStorage`.
 *
 * El componente solamente utiliza:
 *
 * const [userName, setUserName] = useLocalStorage("userName", "");
 *
 * Esto separa la lógica de persistencia de la lógica de presentación del
 * componente y permite reutilizar el custom hook en otros componentes.
 *
 * Time Complexity:
 * O(1)
 *
 * Leer o escribir un único valor mediante `localStorage.getItem` y
 * `localStorage.setItem` se considera una operación constante para este
 * ejercicio.
 *
 * Cada actualización del estado provoca una única escritura en `localStorage`.
 *
 * Space Complexity:
 * O(1)
 *
 * El hook mantiene un único valor de tipo `string` en el estado y una única
 * entrada asociada a la key utilizada.
 */
