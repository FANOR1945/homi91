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
  especialidades: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Specialty',
    },
  ],
});

const User = mongoose.model('User', userSchema);

module.exports = User;
