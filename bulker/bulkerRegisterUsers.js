// const mongoose = require('mongoose');
// const connectDB = require('./database');
// const { Doctor } = require('../models/userModel');
// const Role = require('../models/roleModel');

// const sudAmericaCountries = [
//   'Argentina',
//   'Bolivia',
//   'Chile',
//   'Colombia',
//   'Ecuador',
//   'Paraguay',
//   'Perú',
//   'Uruguay',
//   'Venezuela',
//   'Surinam',
//   'Guyana',
//   'Belice',
// ];

// const citiesByCountry = {
//   Argentina: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata'],
//   Bolivia: ['La Paz', 'Santa Cruz', 'Cochabamba', 'Sucre', 'Potosí'],
//   Chile: ['Santiago', 'Valparaíso', 'Concepción', 'Antofagasta', 'La Serena'],
//   Colombia: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena'],
//   Ecuador: ['Quito', 'Guayaquil', 'Cuenca', 'Ambato', 'Machala'],
//   Paraguay: ['Asunción', 'Ciudad del Este', 'Encarnación', 'PJC'],
//   Perú: ['Lima', 'Arequipa', 'Cusco', 'Trujillo', 'Chiclayo'],
//   Uruguay: ['Montevideo', 'Salto', 'Paysandú', 'Maldonado', 'Tacuarembó'],
//   Venezuela: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maturín'],
//   Surinam: ['Paramaribo', 'Nickerie', 'Albina', 'Moengo', 'Zanderij'],
//   Guyana: ['Georgetown', 'New Amsterdam', 'Anna Regina', 'Linden', 'Bartica'],
//   Belice: ['Belmopan', 'Belice', 'San Ignacio', 'Corozal', 'Orange Walk'],
// };

// const generateDNI = () =>
//   Math.floor(Math.random() * 1000000000)
//     .toString()
//     .padStart(9, '0');

// const generateUsers = (numUsers, allRoles, baseRoleAlias, nombrePrefix) => {
//   const users = [];
//   const apellidos = ['Perez', 'Lopez', 'Ramirez', 'Gonzalez', 'Martinez'];

//   const baseRole = allRoles.find((r) => r.alias === baseRoleAlias);
//   if (!baseRole) {
//     throw new Error(`❌ No se encontró el rol con alias: ${baseRoleAlias}`);
//   }

//   const otherRoles = allRoles.filter((r) => r.alias !== baseRoleAlias);

//   for (let i = 1; i <= numUsers; i++) {
//     const apellido = apellidos[i % apellidos.length];
//     const nationality =
//       sudAmericaCountries[
//         Math.floor(Math.random() * sudAmericaCountries.length)
//       ];
//     const city =
//       citiesByCountry[nationality][
//         Math.floor(Math.random() * citiesByCountry[nationality].length)
//       ];

//     const userRoles = [baseRole._id];
//     const extraCount = Math.floor(Math.random() * 2); // 0 o 1 rol adicional
//     for (let j = 0; j < extraCount; j++) {
//       const randomRole =
//         otherRoles[Math.floor(Math.random() * otherRoles.length)]._id;
//       if (!userRoles.includes(randomRole)) userRoles.push(randomRole);
//     }

//     users.push({
//       nombre: `${nombrePrefix} ${i}`,
//       apellido,
//       dni: generateDNI(),
//       nacionalidad: nationality,
//       ciudad: city,
//       roles: userRoles,
//       especialidades: [],
//       horarios: [],
//       cuentas: [],
//     });
//   }

//   return users;
// };

// const bulkRegisterUsers = async () => {
//   try {
//     await connectDB();

//     const roles = await Role.find();
//     if (roles.length === 0) {
//       console.log('⚠️ No hay roles definidos en la BD.');
//       return;
//     }

//     // Generar usuarios tipo Doctor
//     const doctorUsers = generateUsers(20, roles, 'doctor', 'Dr.');

//     // Generar usuarios tipo User pero también usando modelo Doctor
//     const normalUsers = generateUsers(30, roles, 'user', 'User');

//     // Unir todos los usuarios y guardar solo en modelo Doctor
//     const allUsers = [...doctorUsers, ...normalUsers];
//     const inserted = await Doctor.insertMany(allUsers);

//     console.log(
//       `✅ Se insertaron ${inserted.length} usuarios en el modelo Doctor.`
//     );

//     mongoose.connection.close();
//   } catch (error) {
//     console.error('❌ Error al registrar usuarios:', error.message);
//     mongoose.connection.close();
//   }
// };

// bulkRegisterUsers();

const mongoose = require('mongoose');
const connectDB = require('./database');
const { Admin } = require('../models/userModel');
const Role = require('../models/roleModel');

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

const citiesByCountry = {
  Argentina: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata'],
  Bolivia: ['La Paz', 'Santa Cruz', 'Cochabamba', 'Sucre', 'Potosí'],
  Chile: ['Santiago', 'Valparaíso', 'Concepción', 'Antofagasta', 'La Serena'],
  Colombia: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena'],
  Ecuador: ['Quito', 'Guayaquil', 'Cuenca', 'Ambato', 'Machala'],
  Paraguay: ['Asunción', 'Ciudad del Este', 'Encarnación', 'PJC'],
  Perú: ['Lima', 'Arequipa', 'Cusco', 'Trujillo', 'Chiclayo'],
  Uruguay: ['Montevideo', 'Salto', 'Paysandú', 'Maldonado', 'Tacuarembó'],
  Venezuela: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maturín'],
  Surinam: ['Paramaribo', 'Nickerie', 'Albina', 'Moengo', 'Zanderij'],
  Guyana: ['Georgetown', 'New Amsterdam', 'Anna Regina', 'Linden', 'Bartica'],
  Belice: ['Belmopan', 'Belice', 'San Ignacio', 'Corozal', 'Orange Walk'],
};

const generateDNI = () =>
  Math.floor(Math.random() * 1000000000)
    .toString()
    .padStart(9, '0');

const generateUsers = (numUsers, allRoles, baseRoleAlias, nombrePrefix) => {
  const users = [];
  const apellidos = ['Perez', 'Lopez', 'Ramirez', 'Gonzalez', 'Martinez'];
  const niveles = ['bajo', 'medio', 'alto'];

  const baseRole = allRoles.find((r) => r.alias === baseRoleAlias);
  if (!baseRole) {
    throw new Error(`❌ No se encontró el rol con alias: ${baseRoleAlias}`);
  }

  const otherRoles = allRoles.filter((r) => r.alias !== baseRoleAlias);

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

    const userRoles = [baseRole._id];
    const extraCount = Math.floor(Math.random() * 2); // 0 o 1 rol extra
    for (let j = 0; j < extraCount; j++) {
      const randomRole =
        otherRoles[Math.floor(Math.random() * otherRoles.length)]._id;
      if (!userRoles.includes(randomRole)) userRoles.push(randomRole);
    }

    users.push({
      __t: 'Admin', // importante para que se guarde como Admin
      nombre: `${nombrePrefix} ${i}`,
      apellido,
      dni: generateDNI(),
      nacionalidad: nationality,
      ciudad: city,
      roles: userRoles,
      cuentas: [],
      nivelAdministrador: niveles[Math.floor(Math.random() * niveles.length)],
    });
  }

  return users;
};

const bulkRegisterUsers = async () => {
  try {
    await connectDB();

    const roles = await Role.find();
    if (!roles.length) {
      console.log('⚠️ No hay roles definidos en la BD.');
      return;
    }

    const admins = generateUsers(10, roles, 'administrador', 'Admin');

    const insertados = await Admin.insertMany(admins);

    console.log(
      `✅ Se insertaron ${insertados.length} usuarios como modelo Admin.`
    );

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error al registrar usuarios:', error.message);
    mongoose.connection.close();
  }
};

bulkRegisterUsers();
