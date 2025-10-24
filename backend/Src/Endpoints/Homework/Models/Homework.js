const { homedir } = require("os")

class Homework {
    constructor({ id, namehomework, descriptionhomework, dateDelivery, points }) {
        this.id = id;
        this.namehomework = namehomework; // <-- CORREGIDO
        this.descriptionhomework = descriptionhomework; // <-- CORREGIDO
        this.dateDelivery = dateDelivery;
        this.points = points; // <-- CORREGIDO (plural)
    }
}

module.exports = Homework;