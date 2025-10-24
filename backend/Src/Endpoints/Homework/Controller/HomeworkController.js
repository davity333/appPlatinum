const express = require('express');
const router = express.Router();
const HomeworkRepository = require('../Infrestructure/HomeworkRepository'); // corrige "Infrestructure"
const createHomework = require('../Application/CreateHomework');
const getHomeworkById = require('../Application/GetByIdHomework');
const getAllHomework = require('../Application/GetHomework');
const updateHomework = require('../Application/UpdateHomework');
const deleteHomework = require('../Application/DeleteHomework');

const repo = new HomeworkRepository();

// Crear tarea
router.post('/homework', async (req, res) => {
  try {
    const result = await createHomework(repo)(req.body);
    res.status(201).json(result); // 👈 Devuelve el objeto enviado
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Obtener todas las tareas
router.get('/homework', async (req, res) => {
  try {
    const result = await getAllHomework(repo)();
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener tarea por ID
router.get('/homework/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await getHomeworkById(repo)(id); // ✅ corregido
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

// Actualizar tarea (PUT)
router.put('/homework/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await updateHomework(repo)(id, req.body);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Actualizar parcialmente tarea (PATCH)
router.patch('/homework/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await updateHomework(repo)(id, req.body);
    res.status(200).json({ message: 'Tarea actualizada correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Eliminar tarea
router.delete('/homework/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await deleteHomework(repo)(id);
    res.status(204).send();
    res.status(200).json({ message: 'Tarea actualizada correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
