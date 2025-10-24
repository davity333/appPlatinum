module.exports = (repo) => async (id) => {
  const subject = await repo.getById(id);
  if (!subject) throw new Error('Materia no encontrado');
  return subject;
};
