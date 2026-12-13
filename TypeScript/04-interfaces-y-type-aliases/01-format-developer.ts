/*
Ejercicio 1 — formatDeveloper

Queremos empezar a modelar entidades usando interface.

Crea un type llamado DeveloperRole que solo permita estos valores:

- "frontend"
- "backend"
- "fullstack"


Después crea una interface llamada Developer con:

- readonly id: number
- name: string
- role: DeveloperRole
- experienceYears: number
- github?: string


Crea una función llamada formatDeveloper que:

- Reciba un Developer.
- Devuelva un string.
- El tipo de retorno debe estar escrito explícitamente.

El formato debe ser:

Marc - fullstack - 2 years - github.com/marc

Si el developer NO tiene github:

Anna - frontend - 3 years - No GitHub


Prueba la función con estos dos developers:

Developer 1:
- id: 1
- name: "Marc"
- role: "fullstack"
- experienceYears: 2
- github: "github.com/marc"

Developer 2:
- id: 2
- name: "Anna"
- role: "frontend"
- experienceYears: 3


Importante:

- DeveloperRole debe ser un type.
- Developer debe ser una interface.
- Debes reutilizar DeveloperRole dentro de Developer.
- github debe ser opcional.
- id debe ser readonly.
- No uses any.
- Escribe explícitamente el tipo de retorno de la función.
*/

export {};

type DeveloperRole = "frontend" | "backend" | "fullstack";

interface Developer {
  readonly id: number;
  name: string;
  role: DeveloperRole;
  experienceYears: number;
  github?: string;
}

const developer1: Developer = {
  id: 1,
  name: "Marc",
  role: "fullstack",
  experienceYears: 2,
  github: "github.com/marc",
};

const developer2: Developer = {
  id: 2,
  name: "Anna",
  role: "frontend",
  experienceYears: 3,
};

function formatDeveloper(developer: Developer): string {
  const { name, role, experienceYears, github } = developer;

  const githubLink = github ? github : "No GitHub";

  return `${name} - ${role} - ${experienceYears} years - ${githubLink}`;
}

console.log(formatDeveloper(developer1));
console.log(formatDeveloper(developer2));
// Resultado esperado:
// Marc - fullstack - 2 years - github.com/marc
// Anna - frontend - 3 years - No GitHub

/*
Explanation:
- DeveloperRole is a union type that restricts the possible roles to:
  "frontend", "backend", or "fullstack".

- Developer is defined as an interface because this exercise introduces
  interfaces for modeling object structures.

- The id property is readonly, which means its value cannot be reassigned
  after the Developer object has been created.

- github is optional because it uses the ? modifier.
  This means a Developer object can exist with or without this property.

- The formatDeveloper function receives a Developer and explicitly returns
  a string.

- Object destructuring is used to extract the properties that the function needs.

- The ternary operator checks whether github exists:
    github ? github : "No GitHub"

  If github has a value, that value is used.
  Otherwise, "No GitHub" is used.

- DeveloperRole is reused inside the Developer interface instead of repeating
  the union type. This keeps the types reusable and easier to maintain.

Time Complexity: O(1)
- The function performs a fixed number of operations regardless of the input size.

Space Complexity: O(1)
- The function only creates a fixed number of local variables.
*/
