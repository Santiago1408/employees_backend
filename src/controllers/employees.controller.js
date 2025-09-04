import { pool } from "../db.js";

export const getEmployees = async (req, res) => {
    const result = await pool.query('SELECT * FROM employee')
    console.log('Showing employees list')
    res.json(result[0])
};

export const getEmployeeById = async (req, res) => {
    const [results] = await pool.query('SELECT * FROM employee WHERE id=?', [req.params.id])
    if(results.length >= 1){
      res.json(results[0])
    }else{
      res.status(404).json({
        "status":404,
        "message":"No results!"
      })
    }
}

export const createEmployee = async (req, res) => {
    const {name, salary} = req.body
    const [result] = await pool.query('INSERT INTO employee(name, salary) VALUES (?, ?)', [name, salary])
    console.log('Employee created!')
    res.send({
        id: result.insertId,
        name,
        salary,
        nextInsertion: result.insertId+1
    })
};

export const updateEmployee = async (req, res) => {
  const {id} = req.params
  const {name, salary} = req.body
  const [result] = await pool.query('UPDATE employee SET name=?, salary=? WHERE id=?', [name, salary, id])
  console.log(result)
};

export const deleteEmployee = async (req, res) => {
  const [result] = await pool.query('DELETE FROM employee WHERE id=?', [req.params.id])
  if(result.affectedRows <= 0){
    res.status(404).json({
      'message':'Employee not found'
    })
  }else{
    res.status(204).json({
      'message':'Employee deleted'
    })
  }
}
