import { useState, type ReactNode } from "react";
import { AuthContext, type User } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  function login(user: User) {
    setUser(user);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Explicación:
 *
 * Este ejercicio utiliza Context API para compartir un estado de autenticación
 * y las funciones necesarias para modificarlo entre diferentes componentes.
 *
 * `AuthContext` define la estructura de la información compartida:
 *
 * user
 * login
 * logout
 *
 * `user` puede contener un objeto `User` o `null`:
 *
 * user: User | null
 *
 * Esto permite representar dos estados:
 *
 * usuario autenticado
 *
 * o:
 *
 * usuario no autenticado
 *
 * `login` recibe un usuario:
 *
 * login: (user: User) => void
 *
 * mientras que `logout` no necesita argumentos:
 *
 * logout: () => void
 *
 * `AuthProvider` mantiene el estado real mediante:
 *
 * const [user, setUser] = useState<User | null>(null);
 *
 * La función `login` guarda el usuario recibido:
 *
 * setUser(user);
 *
 * La función `logout` elimina el usuario:
 *
 * setUser(null);
 *
 * El Provider comparte estos valores:
 *
 * <AuthContext.Provider value={{ user, login, logout }}>
 *
 * `children` permite que cualquier componente renderizado dentro de
 * `AuthProvider` pueda consumir este contexto.
 *
 * `AuthStatus` obtiene los valores mediante:
 *
 * const { user, login, logout } = useContext(AuthContext);
 *
 * Si `user` es `null`, se muestra:
 *
 * Not logged in
 *
 * y el botón Login ejecuta:
 *
 * login({
 *   name: "...",
 *   email: "...",
 * });
 *
 * Cuando `login` modifica el estado del Provider:
 *
 * user cambia
 * ↓
 * AuthProvider vuelve a renderizar
 * ↓
 * cambia el valor de AuthContext
 * ↓
 * AuthStatus recibe el nuevo user
 * ↓
 * muestra name y email
 *
 * Al pulsar Logout:
 *
 * logout()
 * ↓
 * setUser(null)
 * ↓
 * cambia el contexto
 * ↓
 * AuthStatus vuelve a mostrar "Not logged in"
 *
 * En `App`, `AuthStatus` debe estar dentro de `AuthProvider`:
 *
 * <AuthProvider>
 *   <AuthStatus />
 * </AuthProvider>
 *
 * Esto garantiza que `AuthStatus` reciba el valor real proporcionado por el
 * Provider en lugar del valor por defecto definido en `createContext`.
 *
 * Este patrón permite centralizar un estado compartido y exponer tanto los
 * datos como las acciones necesarias para modificarlos.
 *
 * Time Complexity:
 *
 * O(1)
 *
 * Las operaciones de login y logout actualizan un único valor de estado y no
 * dependen del tamaño de ninguna colección.
 *
 * Space Complexity:
 *
 * O(1)
 *
 * El contexto mantiene como máximo un objeto `User` y dos funciones, por lo
 * que el espacio utilizado es constante.
 */
