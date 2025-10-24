module.exports = function getStudent(studentRepo) {
  return async function () {
    return await studentRepo.getAll();
  };
};
