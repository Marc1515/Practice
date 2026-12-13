export interface UserCardProps {
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

function UserCard({ name, email, role }: UserCardProps) {
  return (
    <div>
      <h1>{name}</h1>
      <h3>{email}</h3>
      <p>{role}</p>
    </div>
  );
}

export default UserCard;

/*
EXPLICACIÓN

Este ejercicio consiste en crear un componente funcional reutilizable
de React utilizando TypeScript.

1. Definimos una interfaz Props que establece las propiedades
   obligatorias que debe recibir el componente.

2. Utilizamos una unión de literales para restringir el rol del
   usuario a "admin", "editor" o "viewer".

3. El componente UserCard recibe las props y utiliza JSX para
   renderizar el nombre, el email y el rol del usuario.

4. Desde App.tsx reutilizamos el componente con dos objetos
   diferentes mediante el spread operator (...props).

5. Utilizamos "as const" para que TypeScript infiera los valores
   literales de las propiedades y las considere de solo lectura.

TIME COMPLEXITY: O(1)

Cada UserCard realiza una cantidad fija de operaciones para
renderizar tres propiedades. El tiempo no depende del
contenido de los datos recibidos.

SPACE COMPLEXITY: O(1)

Cada UserCard utiliza una cantidad fija de memoria para
generar su estructura JSX, independientemente de los datos
recibidos.

Estas complejidades corresponden a un componente individual.
*/
