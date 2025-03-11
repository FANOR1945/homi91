// utils/accountGenerator.js
const mongoose = require('mongoose');
const Account = require('../models/accountModel'); // Modelo Account
const User = require('../models/userModel'); // Modelo User
const connectDB = require('./database'); // Asegúrate de que la conexión esté configurada correctamente

// Función para generar cuentas de usuario y asociarlas a un usuario
const generateAccounts = async (numAccounts) => {
  const emailProviders = [
    'gmail.com',
    'yahoo.com',
    'outlook.com',
    'hotmail.com',
  ];

  const accounts = [];

  // Obtener todos los usuarios de la base de datos
  const users = await User.find();
  if (users.length === 0) {
    console.log('No se encontraron usuarios para asociar las cuentas.');
    return;
  }

  for (let i = 1; i <= numAccounts; i++) {
    const userIndex = i % users.length; // Asegura que las cuentas se distribuyan entre los usuarios
    const user = users[userIndex]; // Asignar un usuario aleatorio

    const email = `user${i}@${emailProviders[i % emailProviders.length]}`; // Generar email único
    const password = 'password123'; // Contraseña predeterminada

    // Crear la cuenta
    const newAccount = new Account({
      email: email, // Email generado
      contraseña: password, // Contraseña predeterminada
      user: user._id, // Asociamos la cuenta al usuario correspondiente
    });

    // Guardar la cuenta
    await newAccount.save();

    // Actualizar el campo 'cuentas' en el usuario correspondiente
    user.cuentas.push(newAccount._id);
    await user.save(); // Guardar el usuario actualizado
  }

  return accounts;
};

// Función para crear cuentas en masa
const bulkCreateAccounts = async () => {
  try {
    await connectDB(); // Establecer la conexión a la base de datos

    // Generar cuentas para los usuarios
    const accounts = await generateAccounts(50); // Puedes ajustar el número de cuentas a generar

    if (accounts.length > 0) {
      console.log(`Se crearon exitosamente ${accounts.length} cuentas.`);
    }

    // Cerrar la conexión de Mongoose
    mongoose.connection.close();
  } catch (error) {
    console.error('Error al crear cuentas:', error);
    mongoose.connection.close();
  }
};

bulkCreateAccounts(); // Llamar a la función para crear las cuentas
