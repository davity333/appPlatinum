module.exports = function deleteSubject(subjectRepo) {
  return async function (id) {
    const existing = await subjectRepo.getById(id);
    if (!existing) {
      throw new Error("La materia no existe");
    }

    return await studentRepo.deleteSubject(id);
  };
};
