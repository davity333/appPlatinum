module.exports = function deleteStudent(studentRepo) {
  return async function (id) {
    const existing = await studentRepo.getById(id);
    if (!existing) {
      throw new Error("La tarea no existe");
    }

    return await studentRepo.deleteStudent(id);
  };
};
