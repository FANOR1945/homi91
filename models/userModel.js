const mongoose = require('mongoose');

// Esquema de usuario con nuevos campos: ciudad y nacionalidad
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
    unique: true, // DNI único por cada usuario
  },
  nacionalidad: {
    type: String,
    required: true, // La nacionalidad es obligatoria
  },

  ciudad: {
    type: String,
    required: true, // La ciudad es obligatoria
  },
  active: {
    type: Boolean,
    default: true, // Si el usuario está activo o no
  },
  roles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Role' }],

  // Relación con las cuentas, un usuario puede tener múltiples cuentas
  cuentas: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Account', // Relación con el modelo Account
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
