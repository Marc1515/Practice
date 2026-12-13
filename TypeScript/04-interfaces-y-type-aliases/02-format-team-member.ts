/*
Ejercicio 2 — formatTeamMember

Queremos modelar diferentes tipos de miembros de un equipo.

Crea una interface llamada Person con:

- readonly id: number
- name: string
- email: string


Después crea una interface llamada TeamMember que extienda Person y añada:

- department: "frontend" | "backend" | "design"
- active: boolean


Crea una función llamada formatTeamMember que:

- Reciba un TeamMember.
- Devuelva un string.
- El tipo de retorno debe estar escrito explícitamente.

El formato debe ser:

Marc (marc@example.com) - frontend - Active

Si active es false:

Anna (anna@example.com) - design - Inactive


Prueba la función con estos dos miembros:

Team Member 1:
- id: 1
- name: "Marc"
- email: "marc@example.com"
- department: "frontend"
- active: true

Team Member 2:
- id: 2
- name: "Anna"
- email: "anna@example.com"
- department: "design"
- active: false


Importante:

- Person debe ser una interface.
- TeamMember debe ser una interface.
- TeamMember debe extender Person usando extends.
- id debe ser readonly.
- No repitas dentro de TeamMember las propiedades de Person.
- No uses any.
- Usa un ternario para convertir active en "Active" o "Inactive".
- Escribe explícitamente el tipo de retorno de la función.
*/

export {};

interface Person {
  readonly id: number;
  name: string;
  email: string;
}

interface TeamMember extends Person {
  department: "frontend" | "backend" | "design";
  active: boolean;
}

const teamMember1: TeamMember = {
  id: 1,
  name: "Marc",
  email: "marc@example.com",
  department: "frontend",
  active: true,
};

const teamMember2: TeamMember = {
  id: 2,
  name: "Anna",
  email: "anna@example.com",
  department: "design",
  active: false,
};

function formatTeamMember(teamMember: TeamMember): string {
  const { name, email, department, active } = teamMember;

  const activity = active ? "Active" : "Inactive";

  return `${name} (${email}) - ${department} - ${activity}`;
}

console.log(formatTeamMember(teamMember1));
console.log(formatTeamMember(teamMember2));

// Resultado esperado:
// Marc (marc@example.com) - frontend - Active
// Anna (anna@example.com) - design - Inactive

/*
Explanation:
- Person is an interface that defines the common properties shared by people:
  id, name, and email.

- The id property is readonly, so it cannot be reassigned after the object
  has been created.

- TeamMember extends Person using the extends keyword.

- Because TeamMember extends Person, it automatically includes:
  id, name, and email.

- TeamMember then adds its own properties:
  department and active.

- This avoids repeating the properties from Person and makes the types
  easier to maintain and reuse.

- department uses a union of string literals, so only:
  "frontend", "backend", or "design"
  are accepted.

- The formatTeamMember function receives a TeamMember and explicitly
  returns a string.

- Object destructuring is used to extract the properties needed by
  the function.

- A ternary operator converts the boolean active value into a
  user-friendly string:

    active ? "Active" : "Inactive"

- Finally, the function returns the formatted information using
  a template literal.

Time Complexity: O(1)
- The function performs a fixed number of operations regardless of
  the amount of data.

Space Complexity: O(1)
- The function only creates a fixed number of local variables.
*/
