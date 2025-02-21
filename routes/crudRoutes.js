const express = require('express');
const router = express.Router();
const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
} = require('../middlewares/crudMiddleware');
const User = require('../models/userModel');
const Specialty = require('../models/specialtyModel');
const Service = require('../models/serviceModel');

// Rutas CRUD para users
router.post('/crear-user', createItem(User)); // Crear user
router.get('/users', getAllItems(User)); // Obtener todos los users
router.get('/user/:id', getItemById(User)); // Obtener user por ID
router.put('/user/:id', updateItem(User)); // Actualizar user
router.delete('/user/:id/delete', deleteItem(User)); // Eliminar user

// Rutas CRUD para especialidades
router.post('/crear-especialidad', createItem(Specialty)); // Crear especialidad
router.get('/especialidades', getAllItems(Specialty)); // Obtener todas las especialidades
router.get('/especialidad/:id', getItemById(Specialty)); // Obtener especialidad por ID
router.put('/especialidad/:id', updateItem(Specialty)); // Actualizar especialidad
router.delete('/especialidad/:id', deleteItem(Specialty)); // Eliminar especialidad

// Rutas CRUD para servicios
router.post('/crear-servicio', createItem(Service)); // Crear servicio
router.get('/servicios', getAllItems(Service)); // Obtener todos los servicios
router.get('/servicio/:id', getItemById(Service)); // Obtener servicio por ID
router.put('/servicio/:id', updateItem(Service)); // Actualizar servicio
router.delete('/servicio/:id', deleteItem(Service)); // Eliminar servicio

module.exports = router;
