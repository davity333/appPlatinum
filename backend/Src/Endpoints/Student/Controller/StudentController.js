const express = require('express');
const router = express.Router();
const StudentRepository = require('../Infrestructure/StudentRepository'); // corrige "Infrestructure"
const createStudent = require('../Application/CreateStudent');
const getStudentById = require('../Application/GetByIdStudent');
const getAllStudent = require('../Application/GetStudent');
const updateStudent = require('../Application/UpdateStudent');
const deleteStudent = require('../Application/DeleteStudent');

const repo = new StudentRepository;

// Crear tarea
router.post('/student', async (req, res) => {
  try {
    const result = await createStudent(repo)(req.body);
    res.status(201).json(result); // 👈 Devuelve el objeto enviado
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Obtener todas las tareas
router.get('/student', async (req, res) => {
  try {
    const result = await getAllStudent(repo)();
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener tarea por ID
router.get('/student/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await getStudentById(repo)(id); // ✅ corregido
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

// Actualizar tarea (PUT)
router.put('/student/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await updateStudent(repo)(id, req.body);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Actualizar parcialmente tarea (PATCH)
router.patch('/student/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await updateStudent(repo)(id, req.body);
    res.status(200).json({ message: 'Estudiante actualizado correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Eliminar tarea
router.delete('/student/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await deleteStudent(repo)(id);
    res.status(204).send();
    res.status(200).json({ message: 'Estudiante eliminado correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
