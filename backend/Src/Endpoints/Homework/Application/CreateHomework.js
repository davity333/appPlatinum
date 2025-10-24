module.exports = function createHomework(homeworkRepo) {
  return async function (homeworkData) {
    if (!homeworkData.nameHomework) {
      throw new Error("El nombre de la tarea es obligatorio");
    }

    return await homeworkRepo.createHomework(homeworkData);
  };
};
