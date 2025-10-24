module.exports = function getSubject(subjectRepo) {
  return async function () {
    return await subjectRepo.getAll();
  };
};
