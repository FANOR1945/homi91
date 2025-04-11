// models/userModel.js
const mongoose = require('mongoose');
const Account = require('./accountModel'); // Importar el modelo Account

const userSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  apellido: {
    type: String,
    required: true,
  },
  dni: {
    type: String,
    required: true,
    unique: true,
  },
  nacionalidad: {
    type: String,
    required: true,
  },
  ciudad: {
    type: String,
    required: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
  roles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Role' }],
  cuentas: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Account',
    },
  ],
});

const User = mongoose.model('User', userSchema);
const Admin = User.discriminator(
  'Admin',
  new mongoose.Schema({
    nivelAdministrador: {
      type: String,
      enum: ['bajo', 'medio', 'alto'],
      default: 'bajo',
    },
  })
);

const Doctor = User.discriminator(
  'Doctor',
  new mongoose.Schema({
    especialidades: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Specialty',
      },
    ], //se llena al actualiar//e n princpio array vacio
    horarios: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Schedule' }], //se llena al actualiar //e n princpio array vacio
  })
);
module.exports = { User, Doctor, Admin };
