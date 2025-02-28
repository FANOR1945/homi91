const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

// Rutas de autenticación
router.post('/login', authController.login); // Iniciar sesión
router.post('/logout', authController.logout); // Cerrar sesión

module.exports = router;
