import UserCard from "./UserCard";

interface Member {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

interface TeamDirectoryProps {
  members: readonly Member[];
  onSelectedMember: (id: number) => void;
}

function TeamDirectory({ members, onSelectedMember }: TeamDirectoryProps) {
  return (
    <div>
      {members.length !== 0
        ? members.map((user) => (
            <div key={user.id}>
              <UserCard name={user.name} email={user.email} role={user.role} />
              <button onClick={() => onSelectedMember(user.id)}>Select</button>
            </div>
          ))
        : "No team members found"}
    </div>
  );
}

export default TeamDirectory;

/*
EXPLICACIÓN

Este ejercicio practica la comunicación entre componentes
mediante callbacks tipados con TypeScript.

1. Definimos la interfaz Member para representar cada miembro
   del equipo.

2. TeamDirectory recibe dos props:
   - members: un array readonly de miembros.
   - onSelectedMember: una función que recibe un id de tipo number
     y no devuelve ningún valor.

3. Recorremos members utilizando .map() y renderizamos un
   UserCard por cada miembro.

4. Utilizamos member.id como key porque es un identificador
   único y estable.

5. Cada botón utiliza onClick con una arrow function para
   ejecutar onSelectedMember(member.id) únicamente cuando
   ocurre el click.

6. La función handleSelectedMember se define en App y se pasa
   como prop a TeamDirectory.

7. De esta forma, el componente hijo puede comunicar una acción
   al componente padre sin conocer su implementación interna.

TIME COMPLEXITY: O(n)

TeamDirectory recorre todos los miembros mediante .map().
Si existen n miembros, se realizan n iteraciones.

SPACE COMPLEXITY: O(n)

React genera una estructura renderizada para cada miembro,
por lo que el espacio necesario crece proporcionalmente con
el tamaño del array.
*/
