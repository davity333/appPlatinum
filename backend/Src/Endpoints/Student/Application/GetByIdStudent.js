module.exports = (repo) => async (id) => {
  const student = await repo.getById(id);
  if (!student) throw new Error('Estudiante no encontrado');
  return student;
};
