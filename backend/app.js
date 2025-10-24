const express = require('express');
const cors = require('cors'); // <-- 1. IMPORTA CORS
const app = express();
const homeworkRoutes = require('./Src/Endpoints/Homework/Controller/HomeworkController');
const studentRouter = require('./Src/Endpoints/Student/Controller/StudentController')
const subjectRputer = require('./Src/Endpoints/Subject/Controller/SubjectController')

// Define el puerto usando la variable de entorno o 3000 como fallback
const PORT = process.env.PORT || 3000;

app.use(cors()); // <-- 2. HABILITA CORS PARA TODAS LAS RUTAS
app.use(express.json());
app.use('/api',homeworkRoutes);
app.use('/api',studentRouter);
app.use('/api',subjectRputer);

// Usa la variable PORT en ambos lugares
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT} 🚀`);
});