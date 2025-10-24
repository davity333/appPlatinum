const Istudent = require('../Interfaces/IStudent');
const pool = require('../../../Config/config');

class StudentRepository extends Istudent {
  // Obtener todos los estudiantes
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM students');
    return rows;
  }

  // Obtener estudiante por ID
  async getById(id) {
    const [rows] = await pool.query('SELECT * FROM students WHERE idstudents = ?', [id]);
    return rows[0];
  }

  // Crear estudiante
  async createStudent(data) {
    const { nombre, edad, matricula } = data;
    await pool.query(
      'INSERT INTO students (nombre, edad, matricula) VALUES (?, ?, ?)',
      [nombre, edad, matricula]
    );
  }

  // Actualizar estudiante
  async updateStudent(id, data) {
    const { nombre, edad, matricula } = data;
    await pool.query(
      'UPDATE students SET nombre = ?, edad = ?, matricula = ? WHERE idstudents = ?',
      [nombre, edad, matricula, id]
    );
  }

  // Eliminar estudiante
  async deleteStudent(id) {
    await pool.query('DELETE FROM students WHERE idstudents = ?', [id]);
  }
}

module.exports = StudentRepository;
