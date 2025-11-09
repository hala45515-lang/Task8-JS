const employees = [
    { id: 1, name: "Ahmed", department: "Sales", salary: 8500, experience: 5, performance: 4.7, isActive: true },
    { id: 2, name: "Sara", department: "Marketing", salary: 9200, experience: 3, performance: 4.1, isActive: false },
    { id: 3, name: "Omar", department: "IT", salary: 12500, experience: 6, performance: 4.8, isActive: true },
    { id: 4, name: "Laila", department: "Sales", salary: 7800, experience: 2, performance: 3.9, isActive: true },
    { id: 5, name: "Mostafa", department: "IT", salary: 14000, experience: 8, performance: 4.9, isActive: true },
    { id: 6, name: "Nehla", department: "HR", salary: 9400, experience: 4, performance: 4.3, isActive: false },
    { id: 7, name: "Khaled", department: "Marketing", salary: 10200, experience: 7, performance: 4.6, isActive: true },
    { id: 8, name: "Mona", department: "HR", salary: 8000, experience: 5, performance: 4.5, isActive: true }
  ];


  const ActiveEmployees = employees.filter
  (employees => employees.isActive===true &&employees.performance>=4.5);
 

  const averageSalary = employees.reduce((total, employee) => total + employee.salary, 0) / employees.length;


  const updatedEmployees = employees.map(employee => ({
    name: employee.name,
    department: employee.department,
    newSalary: employee.salary * 1.10
  }));
  

  const find =employees.find(employee => employee.performance===Math.max(...employees.map(employee => employee.performance)));
 

  function printEmployees(title, employees) {
    console.log(title);
    employees.forEach(employee => {
      console.log(`Name: ${employee.name}, Department: ${employee.department}, Salary: ${employee.salary}`);
    });
  }

  printEmployees(`⭐ActiveEmployees list:`,ActiveEmployees);
  console.log(`💰Average Salary: ${averageSalary}`);
  printEmployees(`💸UpdatedEmployees list:`,updatedEmployees);
  printEmployees(`👨🏻‍💻Employee with the highest performance:`,[find]);