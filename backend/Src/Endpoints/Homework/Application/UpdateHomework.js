module.exports = function patchHomework(homeworkRepo) {
  return async function (id, partialData) {
    const existing = await homeworkRepo.getById(id);
    if (!existing) {
      throw new Error("La tarea no existe");
    }

    // Mezclar datos existentes con los nuevos
    const updated = {
      ...existing,
      ...partialData,
    };

    return await homeworkRepo.updateHomework(id, updated);
  };
};
