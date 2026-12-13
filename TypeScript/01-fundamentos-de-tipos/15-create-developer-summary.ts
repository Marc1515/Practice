/*
Ejercicio 15 — createDeveloperSummary

Crea una función llamada createDeveloperSummary que reciba:

- name: string
- age: number
- skills: array de strings
- location: una tupla formada por [string, string]
  - primera posición: ciudad
  - segunda posición: país
- nickname: string opcional
- isActive: boolean con valor por defecto true

La función debe devolver:

Si nickname existe:
"Marc (Pepo), 34 - Dublin, Ireland - JavaScript, TypeScript - Active"

Si nickname no existe:
"Anna, 28 - Barcelona, Spain - React, CSS - Inactive"

Requisitos:
- Todos los parámetros deben estar correctamente tipados.
- location debe ser una tupla.
- nickname debe ser opcional.
- isActive debe tener true como valor por defecto.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

function createDeveloperSummary(
  name: string,
  age: number,
  skills: string[],
  location: [string, string],
  nickname?: string,
  isActive: boolean = true,
): string {
  const actividad: string = isActive ? "Active" : "Inactive";
  const joinedSkills: string = skills.join(", ");

  if (nickname !== undefined) {
    return `${name} (${nickname}), ${age} - ${location[0]}, ${location[1]} - ${joinedSkills} - ${actividad}`;
  }

  return `${name}, ${age} - ${location[0]}, ${location[1]} - ${joinedSkills} - ${actividad}`;
}

console.log(
  createDeveloperSummary(
    "Marc",
    34,
    ["JavaScript", "TypeScript"],
    ["Dublin", "Ireland"],
    "Pepo",
  ),
);

console.log(
  createDeveloperSummary(
    "Anna",
    28,
    ["React", "CSS"],
    ["Barcelona", "Spain"],
    undefined,
    false,
  ),
);

// Resultado esperado:
// Marc (Pepo), 34 - Dublin, Ireland - JavaScript, TypeScript - Active
// Anna, 28 - Barcelona, Spain - React, CSS - Inactive
