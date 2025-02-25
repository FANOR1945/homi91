const mongoose = require('mongoose');
const Service = require('../models/serviceModel'); // Asegúrate de que la ruta es correcta
const connectDB = require('./database'); // Importar la función de conexión a MongoDB

const serviceNames = [
  'Consulta General',
  'Cirugía Cardiaca',
  'Neurología Preventiva',
  'Radiología Diagnóstica',
  'Ecografía Abdominal',
  'Endoscopia',
  'Hemodiálisis',
  'Quimioterapia',
  'Fisioterapia',
  'Psicoterapia',
  'Análisis de Sangre',
  'Monitoreo de Cáncer',
  'Vacunación',
  'Pruebas de Función Pulmonar',
  'Consultas de Nutrición',
  'Asesoramiento Genético',
];

// Generar servicios dinámicamente
const generateServices = () => {
  return serviceNames.map((name) => ({
    nombre: name,
    descripcion: `${name} Descripción`, // Puedes añadir una descripción más detallada si lo deseas
    especialidad: null, // El campo specialty comienza vacío
  }));
};

// Función para registrar servicios en bloque
const bulkRegisterServices = async () => {
  try {
    await connectDB(); // Conectar a la base de datos

    const services = generateServices(); // Generar los servicios

    // Insertar servicios en MongoDB
    const result = await Service.insertMany(services);
    console.log(`✅ Se registraron ${result.length} servicios exitosamente.`);

    // Cerrar conexión con la base de datos
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error registrando servicios:', error);
    mongoose.connection.close();
  }
};

bulkRegisterServices(); // Llamar a la función para registrar servicios
