module.exports = function deleteHomework(homeworkRepo) {
  return async function (id) {
    const existing = await homeworkRepo.getById(id);
    if (!existing) {
      throw new Error("La tarea no existe");
    }

    return await homeworkRepo.deleteHomework(id);
  };
};
