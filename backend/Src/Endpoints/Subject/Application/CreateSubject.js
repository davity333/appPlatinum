const { error } = require("console")

module.exports = function createSubject(subjectRepo){
    return async function (subjectData) {
        if(!subjectData.nombre){
            throw new error("El nombre del estudiante es obligatorio")
        }
        return subjectRepo.createSubject(subjectData)
    }
}