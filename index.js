const db = require('./db');

const getAllEmployees = async () => {
  const [rows] = await db.query('SELECT * FROM employees');
  console.log(rows);
};


const getEmployeeById = async (id) => {
  const [rows] = await db.query('SELECT * FROM employees WHERE employee_id = ?', [id]);
  console.log(rows[0]);
};


const addEmployee = async (first_name, last_name, email, position) => {
  await db.query(
    'INSERT INTO employees (first_name, last_name, email, position) VALUES (?, ?, ?, ?)',
    [first_name, last_name, email, position]
  );
  await getAllEmployees();
};


const deleteEmployee = async (id) => {
  await db.query('DELETE FROM employees WHERE employee_id = ?', [id]);
  await getAllEmployees();
};


const updateEmployee = async (id, first_name, last_name, email, position) => {
  await db.query(
    'UPDATE employees SET first_name = ?, last_name = ?, email = ?, position = ? WHERE employee_id = ?',
    [first_name, last_name, email, position, id]
  );
  await getEmployeeById(id);
};


(async () => {
//   await getAllEmployees();
  // await getEmployeeById();
  // await addEmployee();
  // await deleteEmployee();
  // await updateEmployee();
})();
