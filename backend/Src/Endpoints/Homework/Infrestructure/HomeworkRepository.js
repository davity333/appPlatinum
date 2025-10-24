const IHomework = require('../Interfaces/IHomework');
const pool = require('../../../Config/config'); // ajusta si tu conexión está en otra carpeta

class HomeworkRepository extends IHomework {
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM homeworks');
    return rows;
  }

 async getById(id) {
  const [rows] = await pool.query('SELECT * FROM homeworks WHERE idhomework = ?', [id]);
  return rows[0];
}


// En HomeworkRepository.js

async createHomework(data) {
  // ¡¡AQUÍ ESTÁ EL ERROR!! 
  // Estás leyendo con 'h' minúscula
  const { nameHomework, descriptionHomework, dateDelivery, points } = data;
  await pool.query(
    // Pero aquí insertas con 'H' mayúscula (lo cual es correcto para SQL)
    "INSERT INTO homeworks (nameHomework, descriptionHomework, dateDelivery, points) VALUES (?, ?, ?, ?)",
    // Y le pasas las variables con 'h' minúscula (que son undefined)
    [nameHomework, descriptionHomework, dateDelivery, points]
  );
}

// Lo mismo pasa en updateHomework
async updateHomework(id, data) { 
    const { nameHomework, descriptionHomework, dateDelivery, points } = data;

    // Verifica que los valores no sean undefined
     if (!nameHomework || !descriptionHomework) {
        console.error("Error en Update: nameHomework o descriptionHomework son undefined", data);
        throw new Error("El nombre y la descripción de la tarea son obligatorios para actualizar."); 
    }

    const [result] = await pool.query( 
      'UPDATE homeworks SET nameHomework = ?, descriptionHomework = ?, dateDelivery = ?, points = ? WHERE idhomework = ?', 
      [nameHomework, descriptionHomework, dateDelivery, points, id]
    );
    // if (result.affectedRows === 0) {
    //   throw new Error(`No se encontró tarea con id ${id} para actualizar.`);
    // }
  }

  async deleteHomework(id) {
    await pool.query('DELETE FROM homeworks WHERE idhomework = ?', [id]);
  }
}

module.exports = HomeworkRepository;
