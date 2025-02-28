const User = require('../models/userModel'); // Importar el modelo de usuario
const { generateToken } = require('../utils/authUtils');

const authController = {
  // Método para mostrar la página de login
  showLogin: (req, res) => {
    res.render('login.njk', { title: 'Login' });
  },

  // Método para autenticar al usuario
  login: async (req, res) => {
    const { email, password } = req.body;

    try {
      // Buscar al usuario en la base de datos
      const user = await User.findOne({ email });

      // Verificar si el usuario existe
      if (!user) {
        return res.status(401).json({ error: 'Email incorrecto' });
      }

      // Verificar si la contraseña es correcta
      if (!(await user.comparePassword(password))) {
        return res.status(401).json({ error: 'Contraseña incorrecta' });
      }

      // Guardar sesión
      req.session.user = { id: user._id, email: user.email };
      const token = generateToken(user);

      // Almacenar el token en la cookie
      res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 1, // 1 hora de duración del token en la cookie
      });
      // Responder con JSON
      return res.json({
        message: 'Autenticación exitosa',
        user: { id: user._id, email: user.email },
        token,
      });
    } catch (error) {
      console.error('Error al autenticar:', error);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  },

  // Método para cerrar sesión
  logout: (req, res) => {
    // Eliminar la sesión
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: 'Error al cerrar sesión' });
      }

      // Eliminar el token de la cookie
      res.clearCookie('jwt', {
        httpOnly: true,

        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      });

      return res.json({ message: 'Sesión cerrada exitosamente' });
    });
  },
};

module.exports = authController;
