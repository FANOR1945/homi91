const User = require('../models/userModel');
const { generateToken } = require('../utils/authUtils');
const bcrypt = require('bcryptjs'); // Para el hashing de contraseñas

const authController = {
  // Método para mostrar la página de login
  showLogin: (req, res) => {
    res.render('login.njk', { title: 'Login' });
  },

  // Método para autenticar al usuario
  login: async (req, res) => {
    const { email, password } = req.body;

    try {
      const user = await User.findOne({ email });

      if (!user) {
        return res.status(401).json({ error: 'Email incorrecto' });
      }

      if (!(await user.comparePassword(password))) {
        return res.status(401).json({ error: 'Contraseña incorrecta' });
      }

      req.session.user = { id: user._id, email: user.email };
      const token = generateToken(user);

      res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60, // 1 hora de duración del token en la cookie
      });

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

  // Método para registrar un nuevo usuario
  register: async (req, res) => {
    const { name, email, password } = req.body;

    try {
      // Verificar si el usuario ya existe
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res
          .status(400)
          .json({ error: 'El correo electrónico ya está en uso' });
      }

      // Crear un nuevo usuario
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ name, email, password: hashedPassword });

      await newUser.save();
      const token = generateToken(newUser);

      req.session.user = { id: newUser._id, email: newUser.email };

      // Almacenar el token en la cookie
      res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60, // 1 hora
      });

      return res.json({
        message: 'Registro exitoso',
        user: { id: newUser._id, email: newUser.email },
        token,
      });
    } catch (error) {
      console.error('Error al registrar el usuario:', error);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  },

  // Método para cerrar sesión
  logout: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: 'Error al cerrar sesión' });
      }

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
