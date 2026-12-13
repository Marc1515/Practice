/*
Ejercicio 3 — getDevelopmentTeamStats

Queremos modelar un equipo de desarrollo y obtener estadísticas sobre él.


1. Crea un type DeveloperLevel que permita únicamente:

- "junior"
- "mid"
- "senior"


2. Crea una interface BaseDeveloper con:

- readonly id: number
- name: string
- level: DeveloperLevel
- experienceYears: number
- active: boolean


3. Crea una interface FrontendDeveloper que extienda BaseDeveloper y tenga:

- area: "frontend"
- framework: "React" | "Angular" | "Vue"


4. Crea una interface BackendDeveloper que extienda BaseDeveloper y tenga:

- area: "backend"
- language: "Node.js" | "Python" | "Java"


5. Crea un type Developer que pueda ser:

- FrontendDeveloper
- BackendDeveloper


6. Crea una interface TeamStats con esta estructura:

{
  totalDevelopers: number;
  activeDevelopers: number;
  frontendDevelopers: number;
  backendDevelopers: number;
  totalExperienceYears: number;
  mostExperiencedDeveloper: string;
}


7. Crea una función:

getDevelopmentTeamStats(developers: Developer[]): TeamStats


La función debe:

- Contar el número total de developers.
- Contar cuántos están activos.
- Contar cuántos son frontend.
- Contar cuántos son backend.
- Sumar todos los años de experiencia.
- Encontrar el nombre del developer con más experiencia.


Datos de prueba:

const developers: Developer[] = [
  {
    id: 1,
    name: "Marc",
    level: "mid",
    experienceYears: 2,
    active: true,
    area: "frontend",
    framework: "React",
  },
  {
    id: 2,
    name: "Anna",
    level: "senior",
    experienceYears: 7,
    active: true,
    area: "backend",
    language: "Python",
  },
  {
    id: 3,
    name: "John",
    level: "junior",
    experienceYears: 1,
    active: false,
    area: "frontend",
    framework: "Vue",
  },
  {
    id: 4,
    name: "Laura",
    level: "mid",
    experienceYears: 4,
    active: true,
    area: "backend",
    language: "Node.js",
  },
];


Importante:

- DeveloperLevel debe ser un type.
- BaseDeveloper debe ser una interface.
- FrontendDeveloper y BackendDeveloper deben extender BaseDeveloper.
- Developer debe ser un union type.
- TeamStats debe ser una interface.
- No uses any.
- La función debe declarar explícitamente TeamStats como tipo de retorno.
- No puedes modificar el array original.
- Usa la propiedad area para distinguir frontend de backend.
*/

export {};

type DeveloperLevel = "junior" | "mid" | "senior";

interface BaseDeveloper {
  readonly id: number;
  name: string;
  level: DeveloperLevel;
  experienceYears: number;
  active: boolean;
}

interface FrontendDeveloper extends BaseDeveloper {
  area: "frontend";
  framework: "React" | "Angular" | "Vue";
}

interface BackendDeveloper extends BaseDeveloper {
  area: "backend";
  language: "Node.js" | "Python" | "Java";
}

type Developer = FrontendDeveloper | BackendDeveloper;

interface TeamStats {
  totalDevelopers: number;
  activeDevelopers: number;
  frontendDevelopers: number;
  backendDevelopers: number;
  totalExperienceYears: number;
  mostExperiencedDeveloper: string;
}

const developers: Developer[] = [
  {
    id: 1,
    name: "Marc",
    level: "mid",
    experienceYears: 2,
    active: true,
    area: "frontend",
    framework: "React",
  },
  {
    id: 2,
    name: "Anna",
    level: "senior",
    experienceYears: 7,
    active: true,
    area: "backend",
    language: "Python",
  },
  {
    id: 3,
    name: "John",
    level: "junior",
    experienceYears: 1,
    active: false,
    area: "frontend",
    framework: "Vue",
  },
  {
    id: 4,
    name: "Laura",
    level: "mid",
    experienceYears: 4,
    active: true,
    area: "backend",
    language: "Node.js",
  },
];

function getDevelopmentTeamStats(developers: Developer[]): TeamStats {
  if (developers.length === 0) {
    throw new Error("Developers list is empty");
  }
  let mostExperiencedYears = developers[0].experienceYears;

  return developers.reduce(
    (acc, developer) => {
      acc.totalDevelopers++;

      if (developer.active) {
        acc.activeDevelopers++;
      }

      if (developer.area === "frontend") {
        acc.frontendDevelopers++;
      } else {
        acc.backendDevelopers++;
      }

      acc.totalExperienceYears += developer.experienceYears;

      if (developer.experienceYears > mostExperiencedYears) {
        acc.mostExperiencedDeveloper = developer.name;
        mostExperiencedYears = developer.experienceYears;
      }

      return acc;
    },
    {
      totalDevelopers: 0,
      activeDevelopers: 0,
      frontendDevelopers: 0,
      backendDevelopers: 0,
      totalExperienceYears: 0,
      mostExperiencedDeveloper: developers[0].name,
    },
  );
}

console.log(getDevelopmentTeamStats(developers));

// Resultado esperado:
//
// {
//   totalDevelopers: 4,
//   activeDevelopers: 3,
//   frontendDevelopers: 2,
//   backendDevelopers: 2,
//   totalExperienceYears: 14,
//   mostExperiencedDeveloper: "Anna"
// }

/*
Explanation:
- DeveloperLevel is a union type that restricts the possible developer
  levels to "junior", "mid", or "senior".

- BaseDeveloper is an interface containing the properties shared by all
  developers.

- FrontendDeveloper and BackendDeveloper extend BaseDeveloper using
  the extends keyword.

- Each specialized interface has a literal "area" property:

    FrontendDeveloper -> area: "frontend"
    BackendDeveloper  -> area: "backend"

- Developer is a union type:

    FrontendDeveloper | BackendDeveloper

  Because "area" has a different literal value in each interface,
  TypeScript can use it as a discriminant to determine which type
  of developer we are working with.

- TeamStats defines the structure that the function must return.

- Before processing the array, the function checks whether it is empty.
  This prevents accessing developers[0] when no developer exists.

- mostExperiencedYears is initialized using the first developer.
  This avoids using an arbitrary initial value such as 0 and gives us
  a valid value to compare against.

- mostExperiencedDeveloper is also initialized with the first developer's
  name, which ensures that the result remains correct even if the first
  developer is already the most experienced one.

- reduce is used to calculate all statistics in a single traversal of
  the developers array.

- The accumulator stores:
    totalDevelopers
    activeDevelopers
    frontendDevelopers
    backendDevelopers
    totalExperienceYears
    mostExperiencedDeveloper

- totalDevelopers is incremented once for every developer.

- activeDevelopers is incremented only when developer.active is true.

- developer.area is used to determine whether the developer belongs
  to frontend or backend.

- totalExperienceYears accumulates each developer's experienceYears.

- To find the most experienced developer, the current developer's
  experienceYears are compared with mostExperiencedYears.

  If the current developer has more experience:
    - mostExperiencedDeveloper is updated.
    - mostExperiencedYears is updated.

- The accumulator itself is mutated and returned on every reduce iteration.
  This avoids creating a new statistics object during every iteration.

Time Complexity: O(n)
- The developers array is traversed once with reduce.
- Each developer requires only constant-time operations.
- Therefore, the execution time grows linearly with the number of developers.

Space Complexity: O(1)
- The function uses one accumulator object and one auxiliary variable
  regardless of the number of developers.
- No additional array proportional to the input size is created.
*/
