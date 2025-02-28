const mongoose = require('mongoose');
const User = require('../models/userModel'); // Asegúrate de que la ruta sea correcta
const connectDB = require('./database'); // Importa la función connectDB

// Función para eliminar acentos y caracteres especiales
const normalizeEmail = (str) => {
  return str
    .normalize('NFD') // Normalizar caracteres Unicode
    .replace(/[\u0300-\u036f]/g, '') // Eliminar diacríticos (acentos)
    .replace(/[^a-zA-Z0-9._-]/g, ''); // Eliminar caracteres no permitidos
};

// Generar 50 usuarios dinámicamente
const generateUsers = (numUsers) => {
  const users = [];
  const domains = ['gmail.com', 'outlook.com', 'yahoo.com', 'hotmail.com']; // Dominios comunes

  for (let i = 1; i <= numUsers; i++) {
    const lastName = ['Perez', 'Lopez', 'Ramirez', 'Gonzalez', 'Martinez'][
      i % 5
    ]; // Apellido sin acentos
    const firstName = `Dr${i}`; // Nombre base
    const domain = domains[i % domains.length]; // Dominio aleatorio

    // Crear un correo electrónico válido
    const email = `${normalizeEmail(firstName.toLowerCase())}.${normalizeEmail(
      lastName.toLowerCase()
    )}@${domain}`;

    users.push({
      nombre: `Dr. ${i} ${lastName}`, // Nombre completo
      email: email, // Correo electrónico generado y normalizado
      contraseña: 'password123', // Contraseña genérica para pruebas
      especialidades: [], // Especialidades vacías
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
