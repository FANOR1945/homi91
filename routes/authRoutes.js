const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/login', authController.showLogin);
router.post('/login', authController.login);
router.post('/register', authController.register);
router.post('/logout', authController.logout);

// Ruta para validar sesión activa
router.get('/session', authController.checkSession);

module.exports = router;
