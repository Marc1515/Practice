/*
BLOQUE 6 — EJERCICIO 6: getDepartmentSalaries

Calcula el salario total de cada departamento
utilizando Record.

Requisitos:
1. Crear el tipo Department.
2. Crear DepartmentSalaries utilizando Record.
3. Calcular el salario total por departamento.
4. Inicializar todos los departamentos a 0.
5. Devolver un objeto de tipo DepartmentSalaries.
6. No modificar el array original.
*/

export {};

type Department = "development" | "design" | "marketing";

interface Employee {
  id: number;
  name: string;
  department: Department;
  salary: number;
}

type DepartmentSalaries = Record<Department, number>;

function getDepartmentSalaries(employees: Employee[]): DepartmentSalaries {
  return employees.reduce(
    (acc, employee) => {
      acc[employee.department] += employee.salary;

      return acc;
    },
    {
      development: 0,
      design: 0,
      marketing: 0,
    },
  );
}

const employees: Employee[] = [
  {
    id: 1,
    name: "Marc",
    department: "development",
    salary: 3500,
  },
  {
    id: 2,
    name: "Anna",
    department: "design",
    salary: 3000,
  },
  {
    id: 3,
    name: "Carlos",
    department: "development",
    salary: 4000,
  },
  {
    id: 4,
    name: "Laura",
    department: "marketing",
    salary: 2800,
  },
  {
    id: 5,
    name: "David",
    department: "design",
    salary: 3200,
  },
];

console.log(getDepartmentSalaries(employees));

console.log(getDepartmentSalaries([]));

/*
RESULTADOS ESPERADOS:

{
  development: 7500,
  design: 6200,
  marketing: 2800
}

{
  development: 0,
  design: 0,
  marketing: 0
}
*/

/*
EXPLICACIÓN:

1. Department define los departamentos permitidos
   mediante una unión de literales.

2. Record<Department, number> crea un tipo que exige
   una propiedad numérica para cada departamento.

3. Utilizamos reduce para recorrer el array de
   empleados y acumular sus salarios.

4. Inicializamos el acumulador con todos los
   departamentos y sus salarios a 0.

5. En cada iteración accedemos dinámicamente a
   acc[employee.department] y sumamos el salario
   del empleado correspondiente.

6. Devolvemos el objeto acumulador con los salarios
   totales de cada departamento.

7. Si el array está vacío, devolvemos el objeto
   inicial con todos los salarios a 0.

8. El array original no se modifica.

TIME COMPLEXITY: O(n)
- Recorremos el array de empleados una sola vez.
- El acceso y la actualización de cada propiedad
  tienen un coste promedio constante.
- n representa el número de empleados.

SPACE COMPLEXITY: O(1)
- Utilizamos un acumulador con tres propiedades.
- El número de departamentos es fijo.
- El espacio no aumenta con el número de empleados.
*/
