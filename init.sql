/* Usa la base de datos 'david_db', que Docker creará 
  automáticamente gracias a las variables de entorno.
*/
USE david_db;

/* Crear tabla de estudiantes */
CREATE TABLE IF NOT EXISTS students (
    idstudents INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    edad INT,
    matricula VARCHAR(10)
);

/* Crear tabla de tareas */
CREATE TABLE IF NOT EXISTS homeworks (
    idhomework INT AUTO_INCREMENT PRIMARY KEY,
    nameHomework VARCHAR(255),
    descriptionHomework TEXT,
    dateDelivery VARCHAR(25),
    points INT
);

/* Crear tabla de materias */
CREATE TABLE IF NOT EXISTS subject (
    idsubject INT AUTO_INCREMENT PRIMARY KEY,
    nameSubject VARCHAR(150),
    descriptionSubject TEXT,
    teacherSubject VARCHAR(150)
);

/* Inserta tu propio registro para cumplir el requisito 
  de que el endpoint con tu apellido regrese tu nombre.
*/
INSERT INTO students (nombre, edad, matricula) 
VALUES ('David Reynold Guzmán Castro', 20, '233352');