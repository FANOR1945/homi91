const mongoose = require('mongoose');
const Specialty = require('../models/specialtyModel'); // Asegúrate de que la ruta es correcta
const connectDB = require('./database'); // Importar la función de conexión a MongoDB

// Lista de especialidades médicas
const specialtyNames = [
  'Cardiología',
  'Neurología',
  'Pediatría',
  'Dermatología',
  'Gastroenterología',
  'Oncología',
  'Traumatología',
  'Endocrinología',
  'Urología',
  'Oftalmología',
  'Neumología',
  'Otorrinolaringología',
  'Reumatología',
  'Psiquiatría',
  'Cirugía General',
  'Ginecología',
  'Nefrología',
  'Hematología',
  'Alergología',
  'Medicina Interna',
  'Medicina de Familia',
  'Anestesiología',
  'Radiología',
  'Inmunología',
  'Genética Médica',
];

// Generar especialidades dinámicamente
const generateSpecialties = () => {
  return specialtyNames.map((name) => ({
    nombre: name,
    servicios: [], // Inicialmente sin servicios
  }));
};

// Función para registrar especialidades en bloque
const bulkRegisterSpecialties = async () => {
  try {
    await connectDB(); // Conectar a la base de datos

    const specialties = generateSpecialties(); // Generar especialidades

    // Insertar especialidades en MongoDB
    const result = await Specialty.insertMany(specialties);
    console.log(
      `✅ Se registraron ${result.length} especialidades exitosamente.`
    );

    // Cerrar conexión con la base de datos
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error registrando especialidades:', error);
    mongoose.connection.close();
  }
};

bulkRegisterSpecialties(); // Llamar a la función para registrar especialidades
