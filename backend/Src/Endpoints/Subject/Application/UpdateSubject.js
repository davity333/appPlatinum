module.exports = function patchSubject(subjectRepo) {
  return async function (id, partialData) {
    const existing = await subjectRepo.getById(id);
    if (!existing) {
      throw new Error("La tarea no existe");
    }

    // Mezclar datos existentes con los nuevos
    const updated = {
      ...existing,
      ...partialData,
    };

    return await subjectRepo.updateSubject(id, updated);
  };
};
