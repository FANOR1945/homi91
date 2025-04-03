const mongoose = require('mongoose');
const Role = require('../models/roleModel');
const Permission = require('../models/permissionModel'); // Asegúrate de tener el modelo de permisos importado
const connectDB = require('./database');

const roles = [
  'Administrador',
  'Doctor',
  'Paciente',
  'Viewer',
  'Manager',
  'Contributor',
  'Moderator',
  'SuperAdmin',
  'Guest',
  'Support',
  'Auditor',
  'Developer',
  'Designer',
  'Analyst',
  'DataEntry',
  'HR',
];

const getRandomPermissions = async (min, max) => {
  try {
    // Obtenemos todos los permisos de la base de datos (solo los _id)
    const permissions = await Permission.find().select('_id'); // Solo seleccionamos el _id de los permisos
    // Elegimos un número aleatorio de permisos entre min y max
    const numberOfPermissions =
      Math.floor(Math.random() * (max - min + 1)) + min;

    // Seleccionamos permisos aleatorios usando solo los _id
    const randomPermissions = [];
    for (let i = 0; i < numberOfPermissions; i++) {
      const randomPermission =
        permissions[Math.floor(Math.random() * permissions.length)];
      if (!randomPermissions.includes(randomPermission._id)) {
        randomPermissions.push(randomPermission._id);
      }
    }

    return randomPermissions;
  } catch (error) {
    console.error('Error al obtener permisos aleatorios:', error);
  }
};

const updateRoles = async () => {
  try {
    await connectDB();

    // Se actualizan los roles existentes para agregar permissions aleatorios
    for (const roleName of roles) {
      const role = await Role.findOne({ name: roleName });

      if (role) {
        // Si el rol tiene permisos vacíos o nulos, asignamos permisos aleatorios
        if (!role.permisos || role.permisos.length === 0) {
          const randomPermissions = await getRandomPermissions(1, 3); // Entre 1 y 3 permisos
          role.permisos = randomPermissions; // Asignamos permisos aleatorios (solo los _id)
          await role.save();
          console.log(`Rol ${roleName} actualizado con permisos aleatorios.`);
        } else {
          console.log(`El rol ${roleName} ya tiene permisos.`);
        }
      } else {
        // Si el rol no existe, lo creamos con permisos aleatorios
        const randomPermissions = await getRandomPermissions(1, 3); // Entre 1 y 3 permisos
        const newRole = new Role({
          nombre: roleName,
          alias: roleName.toLowerCase(),
          descripcion: `Rol de ${roleName.toLowerCase()}`,
          permisos: randomPermissions, // Asignamos permisos aleatorios (solo los _id)
        });

        await newRole.save();
        console.log(`Rol ${roleName} creado con permisos aleatorios.`);
      }
    }
  } catch (error) {
    console.error('Error al actualizar o crear los roles:', error);
  } finally {
    mongoose.connection.close();
  }
};

updateRoles();
