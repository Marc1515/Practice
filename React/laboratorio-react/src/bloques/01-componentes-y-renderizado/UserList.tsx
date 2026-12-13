import UserCard from "./UserCard";

interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

interface UserListProps {
  users: readonly User[];
}

function UserList({ users }: UserListProps) {
  return (
    <div>
      {users.length !== 0
        ? users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              email={user.email}
              role={user.role}
            />
          ))
        : "No users found"}
    </div>
  );
}

export default UserList;

/*
EXPLICACIÓN

Este ejercicio consiste en renderizar dinámicamente una lista
de usuarios utilizando React y TypeScript.

1. Definimos la interfaz User para representar la estructura
   de cada usuario.

2. Definimos UserListProps con una propiedad users que contiene
   un array readonly de usuarios.

3. Utilizamos readonly User[] porque UserList solamente necesita
   leer los usuarios y no modificar el array recibido.

4. Desestructuramos users directamente en los parámetros del
   componente.

5. Comprobamos si el array contiene usuarios mediante users.length.

6. Si existen usuarios, utilizamos .map() para recorrerlos y
   renderizamos un UserCard por cada elemento.

7. Utilizamos user.id como key porque es un identificador único
   y estable para cada usuario.

8. Si el array está vacío, mostramos "No users found".

TIME COMPLEXITY: O(n)

El componente recorre todos los usuarios mediante .map().
Si existen n usuarios, se realizan n iteraciones.

SPACE COMPLEXITY: O(n)

React genera un elemento UserCard por cada usuario recibido,
por lo que la cantidad de elementos renderizados crece
proporcionalmente con el tamaño del array.
*/
