/*
Exercise 11 — Get Department Summary

Create a function called getDepartmentSummary that receives an array of employees.

Return an object where each department becomes a key.

Each department must contain:
- employeeCount: number of employees in the department
- totalSalary: sum of all salaries in the department
- averageSalary: average salary in the department
- highestPaid: complete employee object with the highest salary
- employees: array containing the names of all employees in the department

Do not modify the original array.

Try to process the employees array only once.

Example:

[
  { id: 1, name: "Marc", department: "Engineering", salary: 40000 },
  { id: 2, name: "Anna", department: "Engineering", salary: 50000 },
  { id: 3, name: "John", department: "Sales", salary: 35000 }
]

Should become:

{
  Engineering: {
    employeeCount: 2,
    totalSalary: 90000,
    averageSalary: 45000,
    highestPaid: {
      id: 2,
      name: "Anna",
      department: "Engineering",
      salary: 50000
    },
    employees: ["Marc", "Anna"]
  },

  Sales: {
    employeeCount: 1,
    totalSalary: 35000,
    averageSalary: 35000,
    highestPaid: {
      id: 3,
      name: "John",
      department: "Sales",
      salary: 35000
    },
    employees: ["John"]
  }
}
*/

function getDepartmentSummary(employees) {
  return employees.reduce((acc, employee) => {
    if (acc[employee.department] === undefined) {
      acc[employee.department] = {
        employeeCount: 1,
        totalSalary: employee.salary,
        averageSalary: employee.salary,
        highestPaid: employee,
        employees: [employee.name],
      };
    } else {
      const numEmplyessByDepartment =
        acc[employee.department].employeeCount + 1;

      const totalSalaryByDepartment =
        acc[employee.department].totalSalary + employee.salary;

      const averageSalaryByDepartment =
        totalSalaryByDepartment / numEmplyessByDepartment;

      let highestPaidEmployee = acc[employee.department].highestPaid;

      if (employee.salary > acc[employee.department].highestPaid.salary) {
        highestPaidEmployee = employee;
      }

      acc[employee.department].employees.push(employee.name);

      acc[employee.department] = {
        employeeCount: numEmplyessByDepartment,
        totalSalary: totalSalaryByDepartment,
        averageSalary: averageSalaryByDepartment,
        highestPaid: highestPaidEmployee,
        employees: acc[employee.department].employees,
      };
    }

    return acc;
  }, {});
}

console.log(
  getDepartmentSummary([
    { id: 1, name: "Marc", department: "Engineering", salary: 42000 },
    { id: 2, name: "Anna", department: "Engineering", salary: 56000 },
    { id: 3, name: "John", department: "Sales", salary: 38000 },
    { id: 4, name: "Laura", department: "Engineering", salary: 51000 },
    { id: 5, name: "David", department: "Sales", salary: 47000 },
    { id: 6, name: "Sophie", department: "HR", salary: 40000 },
    { id: 7, name: "Daniel", department: "HR", salary: 44000 },
  ]),
);

/*
  Expected result:
  
  {
    Engineering: {
      employeeCount: 3,
      totalSalary: 149000,
      averageSalary: 49666.666666666664,
      highestPaid: {
        id: 2,
        name: "Anna",
        department: "Engineering",
        salary: 56000
      },
      employees: ["Marc", "Anna", "Laura"]
    },
  
    Sales: {
      employeeCount: 2,
      totalSalary: 85000,
      averageSalary: 42500,
      highestPaid: {
        id: 5,
        name: "David",
        department: "Sales",
        salary: 47000
      },
      employees: ["John", "David"]
    },
  
    HR: {
      employeeCount: 2,
      totalSalary: 84000,
      averageSalary: 42000,
      highestPaid: {
        id: 7,
        name: "Daniel",
        department: "HR",
        salary: 44000
      },
      employees: ["Sophie", "Daniel"]
    }
  }
  */

/*   Explanation:
    The function uses reduce() to group employees by department.

    If a department does not exist yet, it creates the initial statistics using the current employee.

    If the department already exists, it updates the employee count, total salary, and average salary.

    The function also compares the current employee's salary with the stored highest-paid employee and replaces it only if the current employee earns more.

    The employee's name is added directly to the department's employees array using push().

    Time Complexity: O(n)
    The function iterates through the employees array once. Each object lookup, comparison, assignment, and push operation is O(1) on average.

    Space Complexity: O(n)
    The result stores all employee names and one summary object per department. In the worst case, the total additional space grows linearly with the number of employees. */
