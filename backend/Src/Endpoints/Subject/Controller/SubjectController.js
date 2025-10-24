const express = require('express');
const router = express.Router();
const SubjectRepository = require('../Infrestructure/SubjectRepository'); // corrige "Infrestructure"
const createSubject = require('../Application/CreateSubject');
const getSubjectById = require('../Application/GetByIdSubject');
const getAllSubject = require('../Application/GetSubject');
const updateSubject = require('../Application/UpdateSubject');
const deleteSubject = require('../Application/DeleteSubject');

const repo = new SubjectRepository

// Crear materia
router.post('/subject', async (req, res) => {
  try {
    const result = await createSubject(repo)(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Obtener todas las materias
router.get('/subject', async (req, res) => {
  try {
    const result = await getAllSubject(repo)();
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener materia por ID
router.get('/subject/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await getSubjectById(repo)(id);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

// Actualizar materia (PUT)
router.put('/subject/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await updateSubject(repo)(id, req.body);
    res.status(200).json({ message: 'Materia actualizada correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Actualizar parcialmente materia (PATCH)
router.patch('/subject/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await updateSubject(repo)(id, req.body);
    res.status(200).json({ message: 'Materia actualizada correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Eliminar materia
router.delete('/subject/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await deleteSubject(repo)(id);
    res.status(200).json({ message: 'Materia eliminada correctamente' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;