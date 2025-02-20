const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  especialidades: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Specialty', // Referencia al modelo Specialty
    },
  ],
});

const User = mongoose.model("User", userSchema);

module.exports = User;
