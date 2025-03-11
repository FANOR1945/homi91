const mongoose = require('mongoose');
const Role = require('../models/roleModel');
const Permission = require('../models/permissionModel');
const connectDB = require('./database');

const roles = [
  {
    name: 'Administrador',
    alias: 'admin',
    description: 'Rol de administrador',
  },
  {
    name: 'Doctor',
    alias: 'doctor',
    description: 'Rol para doctores con permisos de atención',
  },
  { name: 'Paciente', alias: 'patient', description: 'Rol de paciente' },
  { name: 'Viewer', alias: 'viewer', description: 'Rol de solo lectura' },
  { name: 'Manager', alias: 'manager', description: 'Rol de gerente' },
  {
    name: 'Contributor',
    alias: 'contributor',
    description: 'Rol de colaborador',
  },
  { name: 'Moderator', alias: 'moderator', description: 'Rol de moderador' },
  {
    name: 'SuperAdmin',
    alias: 'superadmin',
    description: 'Rol de super administrador',
  },
  { name: 'Guest', alias: 'guest', description: 'Rol de invitado' },
  { name: 'Support', alias: 'support', description: 'Rol de soporte' },
  { name: 'Auditor', alias: 'auditor', description: 'Rol de auditor' },
  {
    name: 'Developer',
    alias: 'developer',
    description: 'Rol de desarrollador',
  },
  { name: 'Designer', alias: 'designer', description: 'Rol de diseñador' },
  { name: 'Analyst', alias: 'analyst', description: 'Rol de analista' },
  {
    name: 'DataEntry',
    alias: 'dataentry',
    description: 'Rol de entrada de datos',
  },
  { name: 'HR', alias: 'hr', description: 'Rol de recursos humanos' },
];

const registerRoles = async () => {
  try {
    await connectDB();

    // Verificamos si ya existen roles para evitar duplicados
    const existingRoles = await Role.find();
    if (existingRoles.length > 0) {
      console.log('Los roles ya están registrados en la base de datos.');
      return;
    }

    // Se insertan los roles con un array de permisos vacío
    const rolesWithPermissions = roles.map((role) => ({
      ...role,
      permissions: [], // Se dejan los permisos vacíos
    }));

    await Role.insertMany(rolesWithPermissions);
    console.log('Roles registrados con éxito');
  } catch (error) {
    console.error('Error al registrar roles:', error);
  } finally {
    mongoose.connection.close();
  }
};

registerRoles();
