const express = require('express');
const router = express.Router();
const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
} = require('../middlewares/crudMiddleware');
const { deleteItemsBulk } = require('../middlewares/bulkCrudMiddleware');
const User = require('../models/userModel');
const Account = require('../models/accountModel');
const Role = require('../models/roleModel');
const Specialty = require('../models/specialtyModel');
const Service = require('../models/serviceModel');
const permissionModel = require('../models/permissionModel');

// Rutas CRUD para users
router.post('/create-user', createItem(User)); // Create user
router.get(
  '/getAll-user',
  getAllItems(User, [['roles', 'permisos'], 'cuentas', 'especialidades'])
);

router.get('/user/:id', getItemById(User)); // Obtener user por ID
router.put('/update-user/:id', updateItem(User)); // Actualizar user
router.delete('/user/:id/delete', deleteItem(User)); // Eliminar user

//roles
router.get('/getAll-role', getAllItems(Role, ['permisos'])); // Obtener todos los users
//permission
router.get('/getAll-permission', getAllItems(permissionModel)); // Obtener todos los users
router.delete('/permission/:id/delete', deleteItem(permissionModel)); // Eliminar roles
//eliminar roles
router.delete('/role/:id/delete', deleteItem(Role)); // Eliminar roles
//accounts
router.get('/getAll-account', getAllItems(User, ['cuentas']));
// Rutas CRUD para specialties
router.post('/create-specialty', createItem(Specialty)); // Create specialty
router.get('/getAll-specialty', getAllItems(Specialty, ['servicios'])); // Obtener todas las specialties
router.get('/specialty/:id', getItemById(Specialty)); // Obtener specialty por ID
router.put('/update-specialty/:id', updateItem(Specialty)); // Actualizar specialty
router.delete('/specialty/:id/delete', deleteItem(Specialty)); // Eliminar specialty

// Rutas CRUD para services
router.post('/create-service', createItem(Service)); // Create service
router.get('/getAll-service', getAllItems(Service)); // Obtener todos los services
router.get('/service/:id', getItemById(Service)); // Obtener service por ID
router.put('/update-service/:id', updateItem(Service)); // Actualizar service
router.delete('/service/:id/delete', deleteItem(Service)); // Eliminar service

//bulk

router.post('/user/delete-bulk', deleteItemsBulk(User));
router.post('/specialty/delete-bulk', deleteItemsBulk(Specialty));
router.post('/permission/delete-bulk', deleteItemsBulk(permissionModel));
router.post('/role/delete-bulk', deleteItemsBulk(Role));
module.exports = router;
