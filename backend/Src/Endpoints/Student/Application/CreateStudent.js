const { error } = require("console")

module.exports = function createStudent(studentRepo){
    return async function (studentData) {
        if(!studentData.nombre){
            throw new error("El nombre del estudiante es obligatorio")
        }
        return studentRepo.createStudent(studentData)
    }
}