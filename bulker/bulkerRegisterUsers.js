const mongoose = require('mongoose');
const connectDB = require('./database'); // Asegúrate de que la conexión esté configurada correctamente
const User = require('../models/userModel');

// Lista de países sudamericanos para asignar una nacionalidad aleatoria
const sudAmericaCountries = [
  'Argentina',
  'Bolivia',
  'Chile',
  'Colombia',
  'Ecuador',
  'Paraguay',
  'Perú',
  'Uruguay',
  'Venezuela',
  'Surinam',
  'Guyana',
  'Belice',
];

// Lista de departamentos y ciudades para cada país
const citiesByCountry = {
  Argentina: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata'],
  Bolivia: [
    'La Paz',
    'Santa Cruz de la Sierra',
    'Cochabamba',
    'Sucre',
    'Potosí',
  ],
  Chile: ['Santiago', 'Valparaíso', 'Concepción', 'Antofagasta', 'La Serena'],
  Colombia: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena'],
  Ecuador: ['Quito', 'Guayaquil', 'Cuenca', 'Ambato', 'Machala'],
  Paraguay: [
    'Asunción',
    'Ciudad del Este',
    'Encarnación',
    'Pedro Juan Caballero',
  ],
  Perú: ['Lima', 'Arequipa', 'Cusco', 'Trujillo', 'Chiclayo'],
  Uruguay: ['Montevideo', 'Salto', 'Paysandú', 'Maldonado', 'Tacuarembó'],
  Venezuela: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maturín'],
  Surinam: ['Paramaribo', 'Nickerie', 'Albina', 'Moengo', 'Zanderij'],
  Guyana: ['Georgetown', 'New Amsterdam', 'Anna Regina', 'Linden', 'Bartica'],
  Belice: [
    'Belmopan',
    'Ciudad de Belice',
    'San Ignacio',
    'Corozal',
    'Orange Walk',
  ],
};

// Generar DNI boliviano aleatorio, asociado a un departamento
const generateBolivianDNI = (department) => {
  const departmentCodes = {
    'La Paz': '1',
    'Santa Cruz': '2',
    Cochabamba: '3',
    Oruro: '4',
    Potosí: '5',
    Sucre: '6',
    Tarija: '7',
    Beni: '8',
    Pando: '9',
  };

  const departmentCode = departmentCodes[department];
  const number = Math.floor(Math.random() * 10000000); // Generar un número de 7 dígitos
  return `${departmentCode}${number.toString().padStart(7, '0')}`; // Combinación de código de departamento y número
};

// Generar 50 usuarios dinámicamente con ciudad, nacionalidad y DNI
const generateUsers = (numUsers) => {
  const users = [];
  const apellidos = ['Perez', 'Lopez', 'Ramirez', 'Gonzalez', 'Martinez']; // Apellidos de ejemplo

  for (let i = 1; i <= numUsers; i++) {
    const apellido = apellidos[i % apellidos.length]; // Apellido aleatorio
    const nationality =
      sudAmericaCountries[
        Math.floor(Math.random() * sudAmericaCountries.length)
      ]; // Nacionalidad aleatoria de Sudamérica

    // Obtener una ciudad según la nacionalidad
    const cities = citiesByCountry[nationality];
    const city = cities[Math.floor(Math.random() * cities.length)]; // Ciudad aleatoria del país seleccionado

    // Generar DNI boliviano si la nacionalidad es Bolivia, o un DNI genérico para otros países
    let dni;
    if (nationality === 'Bolivia') {
      dni = generateBolivianDNI(city); // Generar un DNI boliviano relacionado con la ciudad
    } else {
      dni = Math.floor(Math.random() * 1000000000)
        .toString()
        .padStart(9, '0'); // DNI genérico de 9 dígitos
    }

    users.push({
      nombre: `Dr. ${i}`, // Nombre base
      apellido: apellido, // Apellido
      dni: dni, // DNI generado
      nacionalidad: nationality, // Nacionalidad aleatoria de Sudamérica
      ciudad: city, // Ciudad aleatoria del país
      especialidades: [], // Especialidades vacías
      cuentas: [], // Cuentas vacías
    });
  }
  return users;
};

// Función para registrar usuarios en masa
const bulkRegisterUsers = async () => {
  try {
    await connectDB(); // Establecer la conexión a la base de datos

    const users = generateUsers(50); // Generar 50 usuarios dinámicamente

    // Insertar usuarios en MongoDB
    const result = await User.insertMany(users);
    console.log(`Se registraron exitosamente ${result.length} usuarios.`);

    // Cerrar la conexión de Mongoose
    mongoose.connection.close();
  } catch (error) {
    console.error('Error al registrar usuarios:', error);
    mongoose.connection.close();
  }
};

bulkRegisterUsers(); // Llamar a la función para registrar usuarios
