const mongoose = require('mongoose');
const connectDB = require('./database'); // Conexión a MongoDB
const User = require('../models/userModel');
const Role = require('../models/roleModel'); // Importamos el modelo de roles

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

// Lista de ciudades por país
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

// Generar DNI aleatorio
const generateDNI = () =>
  Math.floor(Math.random() * 1000000000)
    .toString()
    .padStart(9, '0');

// 🔹 **Generar usuarios con roles aleatorios**
const generateUsers = (numUsers, roleIds) => {
  const users = [];
  const apellidos = ['Perez', 'Lopez', 'Ramirez', 'Gonzalez', 'Martinez']; // Lista de apellidos

  for (let i = 1; i <= numUsers; i++) {
    const apellido = apellidos[i % apellidos.length];
    const nationality =
      sudAmericaCountries[
        Math.floor(Math.random() * sudAmericaCountries.length)
      ];
    const city =
      citiesByCountry[nationality][
        Math.floor(Math.random() * citiesByCountry[nationality].length)
      ];

    // Asignar roles aleatorios al usuario (1 a 2 roles por usuario)
    const userRoles = [];
    const numRoles = Math.floor(Math.random() * 2) + 1; // 1 o 2 roles por usuario
    for (let j = 0; j < numRoles; j++) {
      const randomRole = roleIds[Math.floor(Math.random() * roleIds.length)];
      if (!userRoles.includes(randomRole)) userRoles.push(randomRole);
    }

    users.push({
      nombre: `Dr. ${i}`,
      apellido: apellido,
      dni: generateDNI(),
      nacionalidad: nationality,
      ciudad: city,
      roles: userRoles, // Asignamos roles al usuario
      especialidades: [],
      cuentas: [],
    });
  }
  return users;
};

// 🔹 **Función para registrar usuarios con roles**
const bulkRegisterUsers = async () => {
  try {
    await connectDB(); // Conectar a la base de datos

    const roles = await Role.find(); // Obtener todos los roles de la base de datos
    if (roles.length === 0) {
      console.log(
        'No hay roles en la base de datos. Asegúrate de crearlos antes.'
      );
      return;
    }

    const roleIds = roles.map((role) => role._id); // Extraer los IDs de los roles

    const users = generateUsers(50, roleIds); // Generar 50 usuarios con roles asignados

    const result = await User.insertMany(users); // Insertar en la base de datos
    console.log(
      `✅ Se registraron exitosamente ${result.length} usuarios con roles.`
    );

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error al registrar usuarios:', error);
    mongoose.connection.close();
  }
};

bulkRegisterUsers(); // Ejecutar la función
