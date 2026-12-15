export interface EmployeePayload {
  firstName: string;
  lastName: string;
  email: string;
}

export interface Employee extends EmployeePayload {
  id: string;
}

let employees: Employee[] = [
  { id: '1', firstName: 'Sandip', lastName: 'Perera', email: 'sandip@example.com' },
  { id: '2', firstName: 'Navod', lastName: 'Gunasinghe', email: 'navod@example.com' },
  { id: '3', firstName: 'Amara', lastName: 'Senarath', email: 'amara@example.com' },
];

let nextId = 4;

export const getEmployees = async (): Promise<Employee[]> => {
  return [...employees];
};

export const addEmployee = async (employee: EmployeePayload): Promise<Employee> => {
  const created: Employee = {
    id: String(nextId++),
    ...employee,
  };
  employees = [...employees, created];
  return created;
};

export const getEmployeeById = async (id: string): Promise<Employee> => {
  const found = employees.find((emp) => emp.id === id);
  if (!found) {
    throw new Error(`Employee with id ${id} not found`);
  }
  return { ...found };
};

export const updateEmployee = async (id: string, employee: EmployeePayload): Promise<Employee> => {
  let updated: Employee | undefined;
  employees = employees.map((emp) => {
    if (emp.id === id) {
      updated = { id, ...employee };
      return updated;
    }
    return emp;
  });
  if (!updated) {
    throw new Error(`Employee with id ${id} not found`);
  }
  return updated;
};

export const deleteEmployee = async (id: string): Promise<void> => {
  employees = employees.filter((emp) => emp.id !== id);
};