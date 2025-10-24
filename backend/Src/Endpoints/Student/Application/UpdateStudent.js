module.exports = function patchStudent(studentRepo) {
  return async function (id, partialData) {
    const existing = await studentRepo.getById(id);
    if (!existing) {
      throw new Error("La tarea no existe");
    }

    // Mezclar datos existentes con los nuevos
    const updated = {
      ...existing,
      ...partialData,
    };

    return await studentRepo.updateStudent(id, updated);
  };
};
