const ISubject = require('../Interface/ISubject');
const pool = require('../../../Config/config');

class SubjectRepository extends ISubject {
  // Obtener todos los estudiantes
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM subject');
    return rows;
  }

  // Obtener estudiante por ID
  async getById(id) {
    const [rows] = await pool.query('SELECT * FROM students WHERE idsubject = ?', [id]);
    return rows[0];
  }

  // Crear estudiante
  async createStudent(data) {
    const { nameSubject, descriptionSubject, teacherSubject } = data;
    await pool.query(
      'INSERT INTO subject (nameSubject, descriptionSubject, teacherSubject) VALUES (?, ?, ?)',
      [nameSubject, descriptionSubject, teacherSubject]
    );
  }

  // Actualizar estudiante
  async updateStudent(id, data) {
    const { nameSubject, descriptionSubject, teacherSubject } = data;
    await pool.query(
      'UPDATE subject SET nameSubject=?, descriptionSubject=?, teacherSubject=? WHERE idsubject=?',
      [nameSubject, descriptionSubject, teacherSubject, id]
    );
  }

  // Eliminar estudiante
  async deleteStudent(id) {
    await pool.query('DELETE FROM subject WHERE idsubject=?', [id]);
  }
}

module.exports = SubjectRepository;
