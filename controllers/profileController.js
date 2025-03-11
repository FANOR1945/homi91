const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

const profileController = {
  // Mostrar la página de perfil
  showProfile: (req, res) => {
    if (!req.session.user) {
      return res.redirect('/login');
    }

    res.render('profile.njk', { title: 'Perfil', user: req.session.user });
  },

  // Obtener información del perfil
  getProfile: async (req, res) => {
    try {
      if (!req.session.user) {
        return res.status(401).json({ error: 'No autorizado' });
      }

      const user = await User.findById(req.session.user.id);
      if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }

      return res.json({
        user: { id: user._id, email: user.email, name: user.name },
      });
    } catch (error) {
      console.error('Error al obtener el perfil:', error);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  },

  // Actualizar perfil
  updateProfile: async (req, res) => {
    const { name, email, password } = req.body;

    try {
      if (!req.session.user) {
        return res.status(401).json({ error: 'No autorizado' });
      }

      const user = await User.findById(req.session.user.id);
      if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }

      if (name) user.name = name;
      if (email) user.email = email;
      if (password) {
        user.password = await bcrypt.hash(password, 10); // Hashear la nueva contraseña
      }

      await user.save();

      if (email) req.session.user.email = email;

      return res.json({
        message: 'Perfil actualizado exitosamente',
        user: { id: user._id, email: user.email, name: user.name },
      });
    } catch (error) {
      console.error('Error al actualizar el perfil:', error);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  },
};

module.exports = profileController;
