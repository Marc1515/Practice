/*
BLOQUE 6 — EJERCICIO 7: getDepartmentReport

Genera un informe de estadísticas por departamento
utilizando Record con objetos.

Requisitos:
1. Definir DepartmentReport utilizando Record.
2. Calcular employeeCount por departamento.
3. Calcular totalSalary por departamento.
4. Calcular averageSalary por departamento.
5. Mantener los valores a 0 si no hay empleados.
6. Utilizar reduce.
7. No modificar el array original.
8. Declarar explícitamente el tipo de retorno.
*/

export {};

type Department = "development" | "design" | "marketing";

interface Employee {
  id: number;
  name: string;
  department: Department;
  salary: number;
}

interface DepartmentStats {
  employeeCount: number;
  totalSalary: number;
  averageSalary: number;
}

type DepartmentReport = Record<Department, DepartmentStats>;

function getDepartmentReport(employees: Employee[]): DepartmentReport {
  return employees.reduce(
    (acc, employee) => {
      const department = acc[employee.department];

      const employeeCount = department.employeeCount + 1;
      const totalSalary = department.totalSalary + employee.salary;
      const averageSalary = totalSalary / employeeCount;

      department.employeeCount = employeeCount;
      department.totalSalary = totalSalary;
      department.averageSalary = averageSalary;

      return acc;
    },
    {
      development: {
        employeeCount: 0,
        totalSalary: 0,
        averageSalary: 0,
      },
      design: {
        employeeCount: 0,
        totalSalary: 0,
        averageSalary: 0,
      },
      marketing: {
        employeeCount: 0,
        totalSalary: 0,
        averageSalary: 0,
      },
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

console.log(getDepartmentReport(employees));

console.log(getDepartmentReport([]));

/*
RESULTADO ESPERADO:

{
  development: {
    employeeCount: 2,
    totalSalary: 7500,
    averageSalary: 3750
  },
  design: {
    employeeCount: 2,
    totalSalary: 6200,
    averageSalary: 3100
  },
  marketing: {
    employeeCount: 1,
    totalSalary: 2800,
    averageSalary: 2800
  }
}

Para un array vacío:

{
  development: {
    employeeCount: 0,
    totalSalary: 0,
    averageSalary: 0
  },
  design: {
    employeeCount: 0,
    totalSalary: 0,
    averageSalary: 0
  },
  marketing: {
    employeeCount: 0,
    totalSalary: 0,
    averageSalary: 0
  }
}
*/

/*
EXPLICACIÓN:

1. Record<Department, DepartmentStats> define un objeto
   que contiene las estadísticas de cada departamento.

2. Inicializamos todos los departamentos con sus
   estadísticas a 0.

3. Utilizamos reduce para recorrer todos los empleados.

4. Guardamos en department una referencia al objeto
   de estadísticas del departamento actual.

5. Calculamos el nuevo número de empleados, el salario
   total y el salario medio.

6. Actualizamos directamente las propiedades de
   department. Como es una referencia al objeto del
   acumulador, los cambios se reflejan en acc.

7. Devolvemos el acumulador en cada iteración.

8. El array original de empleados no se modifica.

TIME COMPLEXITY: O(n)
- Recorremos el array de empleados una sola vez.
- Cada iteración realiza operaciones de coste constante.
- n representa el número de empleados.

SPACE COMPLEXITY: O(1)
- El acumulador contiene tres departamentos fijos.
- Utilizamos un número constante de variables auxiliares.
- El espacio no aumenta con el número de empleados.
*/
