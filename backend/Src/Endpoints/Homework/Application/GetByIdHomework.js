module.exports = (repo) => async (id) => {
  const homework = await repo.getById(id);
  if (!homework) throw new Error('Tarea no encontrada');
  return homework;
};
