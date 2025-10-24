module.exports = function getHomework(homeworkRepo) {
  return async function () {
    return await homeworkRepo.getAll();
  };
};
