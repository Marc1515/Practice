/*
Ejercicio 4 — calculatePayrollSummary

Una empresa tiene tres tipos diferentes de empleados y quiere calcular
el coste total de nóminas.

Cada tipo de empleado calcula su pago mensual de una forma diferente.


1. Crea una interface BaseEmployee con:

- readonly id: number
- name: string
- active: boolean


2. Crea una interface FullTimeEmployee que extienda BaseEmployee:

- employmentType: "full-time"
- monthlySalary: number


3. Crea una interface Contractor que extienda BaseEmployee:

- employmentType: "contractor"
- hourlyRate: number
- hoursWorked: number


4. Crea una interface Intern que extienda BaseEmployee:

- employmentType: "intern"
- monthlyStipend: number


5. Crea un type Employee que pueda ser:

- FullTimeEmployee
- Contractor
- Intern


6. Crea una interface PayrollSummary:

{
  totalEmployees: number;
  activeEmployees: number;
  fullTimeEmployees: number;
  contractors: number;
  interns: number;
  totalPayroll: number;
  highestPaidEmployee: string;
}


7. Crea la función:

calculatePayrollSummary(employees: Employee[]): PayrollSummary


REGLAS PARA CALCULAR EL PAGO DE CADA EMPLEADO:

Full-time:
monthlySalary

Contractor:
hourlyRate * hoursWorked

Intern:
monthlyStipend


La función debe:

- Lanzar un error si el array está vacío.
- Contar el total de empleados.
- Contar empleados activos.
- Contar cuántos empleados hay de cada tipo.
- Calcular cuánto cobra cada empleado según su employmentType.
- Calcular el coste total de payroll.
- Encontrar el nombre del empleado que cobra más.


IMPORTANTE:

Debes usar employmentType para hacer narrowing.

Por ejemplo, TypeScript NO debería permitirte hacer esto directamente:

employee.hourlyRate

porque Employee puede ser también FullTimeEmployee o Intern.

Primero tendrás que comprobar qué tipo de empleado es.


Intenta resolver toda la lógica recorriendo el array una sola vez.

No uses:

- any
- sort()
- toSorted()
- filter()
- map()

Puedes usar:

- reduce()
- if
- switch


Datos de prueba:

const employees: Employee[] = [
  {
    id: 1,
    name: "Marc",
    active: true,
    employmentType: "full-time",
    monthlySalary: 4200,
  },
  {
    id: 2,
    name: "Anna",
    active: true,
    employmentType: "contractor",
    hourlyRate: 40,
    hoursWorked: 120,
  },
  {
    id: 3,
    name: "John",
    active: false,
    employmentType: "intern",
    monthlyStipend: 1200,
  },
  {
    id: 4,
    name: "Laura",
    active: true,
    employmentType: "contractor",
    hourlyRate: 35,
    hoursWorked: 100,
  },
];


Resultado esperado:

{
  totalEmployees: 4,
  activeEmployees: 3,
  fullTimeEmployees: 1,
  contractors: 2,
  interns: 1,
  totalPayroll: 13700,
  highestPaidEmployee: "Anna"
}
*/

export {};

interface BaseEmployee {
  readonly id: number;
  name: string;
  active: boolean;
}

interface FullTimeEmployee extends BaseEmployee {
  employmentType: "full-time";
  monthlySalary: number;
}

interface Contractor extends BaseEmployee {
  employmentType: "contractor";
  hourlyRate: number;
  hoursWorked: number;
}

interface Intern extends BaseEmployee {
  employmentType: "intern";
  monthlyStipend: number;
}

type Employee = FullTimeEmployee | Contractor | Intern;

interface PayrollSummary {
  totalEmployees: number;
  activeEmployees: number;
  fullTimeEmployees: number;
  contractors: number;
  interns: number;
  totalPayroll: number;
  highestPaidEmployee: string;
}

const employees: Employee[] = [
  {
    id: 1,
    name: "Marc",
    active: true,
    employmentType: "full-time",
    monthlySalary: 4200,
  },
  {
    id: 2,
    name: "Anna",
    active: true,
    employmentType: "contractor",
    hourlyRate: 40,
    hoursWorked: 120,
  },
  {
    id: 3,
    name: "John",
    active: false,
    employmentType: "intern",
    monthlyStipend: 1200,
  },
  {
    id: 4,
    name: "Laura",
    active: true,
    employmentType: "contractor",
    hourlyRate: 35,
    hoursWorked: 100,
  },
];

function calculatePayrollSummary(employees: Employee[]): PayrollSummary {
  if (employees.length === 0) {
    throw new Error("Employees list is empty");
  }

  let highestSalary = 0;
  let totalContractorSalary = 0;

  return employees.reduce(
    (acc, employee) => {
      acc.totalEmployees++;

      employee.active ? acc.activeEmployees++ : acc.activeEmployees;

      switch (employee.employmentType) {
        case "full-time":
          acc.fullTimeEmployees++;
          acc.totalPayroll += employee.monthlySalary;
          if (employee.monthlySalary > highestSalary) {
            highestSalary = employee.monthlySalary;
            acc.highestPaidEmployee = employee.name;
          }
          break;
        case "contractor":
          acc.contractors++;
          totalContractorSalary = employee.hourlyRate * employee.hoursWorked;
          acc.totalPayroll += totalContractorSalary;
          if (totalContractorSalary > highestSalary) {
            highestSalary = totalContractorSalary;
            acc.highestPaidEmployee = employee.name;
          }
          break;
        case "intern":
          acc.interns++;
          acc.totalPayroll += employee.monthlyStipend;
          if (employee.monthlyStipend > highestSalary) {
            highestSalary = employee.monthlyStipend;
            acc.highestPaidEmployee = employee.name;
          }
          break;
      }

      return acc;
    },
    {
      totalEmployees: 0,
      activeEmployees: 0,
      fullTimeEmployees: 0,
      contractors: 0,
      interns: 0,
      totalPayroll: 0,
      highestPaidEmployee: employees[0].name,
    },
  );
}

console.log(calculatePayrollSummary(employees));

/*
Explanation:
- BaseEmployee contains the properties shared by every employee:
  id, name, and active.

- FullTimeEmployee, Contractor, and Intern extend BaseEmployee and add
  properties specific to each employment type.

- Employee is a discriminated union:

    FullTimeEmployee | Contractor | Intern

- The employmentType property acts as the discriminant.

  When the switch checks:

    employee.employmentType

  TypeScript narrows Employee to the corresponding specific interface.

  For example:

    case "full-time":
      employee is treated as FullTimeEmployee
      so monthlySalary is available.

    case "contractor":
      employee is treated as Contractor
      so hourlyRate and hoursWorked are available.

    case "intern":
      employee is treated as Intern
      so monthlyStipend is available.

- The function first checks whether the employees array is empty.
  This prevents accessing employees[0] when no employee exists.

- reduce is used to calculate all payroll statistics in a single traversal.

- totalEmployees is incremented once for every employee.

- activeEmployees is incremented only when employee.active is true.

- The switch statement determines the employee type and increments
  the corresponding counter.

- Each employee type calculates its salary differently:

    Full-time:
      monthlySalary

    Contractor:
      hourlyRate * hoursWorked

    Intern:
      monthlyStipend

- Each calculated salary is added to totalPayroll.

- highestSalary stores the highest salary found so far.

- When the current employee's salary is greater than highestSalary:
    - highestSalary is updated.
    - highestPaidEmployee is updated with the employee's name.

- break is required in every switch case to prevent fall-through into
  the following cases.

Time Complexity: O(n)
- The employees array is traversed once using reduce.
- Each employee requires a constant amount of work.
- Therefore, the total execution time grows linearly with the number
  of employees.

Space Complexity: O(1)
- The function uses a fixed-size accumulator and a few auxiliary variables.
- No additional data structure grows with the number of employees.
*/
