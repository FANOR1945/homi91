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
const {
  User,
  Doctor,
  Admin,
  Director,
  Paciente,
} = require('../models/userModel');
const Account = require('../models/accountModel');
const Role = require('../models/roleModel');
const Specialty = require('../models/specialtyModel');
const Service = require('../models/serviceModel');
const Permission = require('../models/permissionModel');
const Schedule = require('../models/scheduleModel');
const Appointment = require('../models/Appointment');
const HistoryClinic = require('../models/HistoryClinic');

// Rutas CRUD

//get-all
router.get('/getAll-permission', getAllItems(Permission)); // Obtener todos los users
router.get('/getAll-role', getAllItems(Role, ['permisos'])); // Obtener todos los users

router.get('/getAll-user', async (req, res) => {
  const { type } = req.query; // typo puede ser: 'Doctor', 'Admin', etc.

  const modelsMap = {
    User,
    Doctor,
    Admin,
    Director,
    Paciente,
  };

  const refMap = {
    User: [['roles', 'permisos']],
    Doctor: [
      ['roles', 'permisos'],
      'cuentas',
      'especialidades',
      'horarios',
      'programacionCitas',
    ],
    Admin: [['roles', 'permisos'], 'cuentas'],
    Director: [
      ['roles', 'permisos'],
      'cuentas',
      'servicios',
      'especialidades',
      'horariosAtencion',
    ],
    Paciente: [['roles', 'permisos'], 'cuentas', 'citas', 'historialClinico'],
  };

  const SelectedModel = modelsMap[type || 'User'];
  const refFields = refMap[type || 'User'];

  if (!SelectedModel) {
    return res
      .status(400)
      .json({ success: false, error: 'Tipo de usuario no válido' });
  }

  // Usamos el middleware existente
  const handler = getAllItems(SelectedModel, refFields);
  return handler(req, res); // Ejecutamos el middleware directamente
});

// router.get('/getAll-account', async (req, res) => {
//   const { type } = req.query;

//   const modelsMap = {
//     User,
//     Doctor,
//     Admin,
//     Director,
//     Paciente,
//   };

//   const refMap = {
//     User: ['cuentas'],
//     Doctor: ['cuentas'],
//     Admin: ['cuentas'],
//     Director: ['cuentas'],
//     Paciente: ['cuentas'],
//   };

//   const SelectedModel = modelsMap[type || 'User'];
//   const refFields = refMap[type || 'User'];

//   if (!SelectedModel) {
//     return res
//       .status(400)
//       .json({ success: false, error: 'Tipo de usuario no válido' });
//   }

//   const handler = getAllItems(SelectedModel, refFields);
//   return handler(req, res);
// });
router.get(
  '/getAll-account',
  getAllItems(Account, [
    {
      path: 'user',
      populate: [
        {
          path: 'roles',
          populate: {
            path: 'permisos',
          },
        },
      ],
    },
  ])
);

router.get('/getAll-service', getAllItems(Service)); // Obtener todos los services
router.get('/getAll-specialty', getAllItems(Specialty, ['servicios'])); // Obtener todas las specialties

router.get('/getAll-schedule', getAllItems(Schedule)); // Obtener todas las specialties
router.get('/getAll-appointment', getAllItems(Appointment)); // Obtener todas las specialties
router.get('/getAll-hstoryClinic', getAllItems(HistoryClinic)); // Obtener todas las specialties

//create
router.post('/create-user', createItem(User)); // Create user
router.post('/create-service', createItem(Service)); // Create service

//get-id
router.get('/permission/:id', getItemById(Permission)); // Obtener user por ID
router.get('/user/:id', getItemById(User)); // Obtener user por ID
router.get('/service/:id', getItemById(Service)); // Obtener service por ID
router.get('/specialty/:id', getItemById(Specialty)); // Obtener specialty por ID

//update-id
router.put('/update-user/:id', updateItem(User)); // Actualizar user
router.put('/update-service/:id', updateItem(Service)); // Actualizar service
router.put('/update-specialty/:id', updateItem(Specialty)); // Actualizar specialty

// Rutas CRUD para specialties

router.post('/create-specialty', createItem(Specialty)); // Create specialty

//delete
router.delete('/permission/:id/delete', deleteItem(Permission)); // Eliminar roles
router.delete('/role/:id/delete', deleteItem(Role)); // Eliminar roles

router.delete('/user/:id/delete', async (req, res) => {
  const { type } = req.query; // El tipo de modelo, como Doctor, Admin, etc.
  const { id } = req.params;

  const modelsMap = {
    User,
    Doctor,
    Admin,
    Director,
    Paciente,
  };

  const SelectedModel = modelsMap[type || 'User'];

  if (!SelectedModel) {
    return res
      .status(400)
      .json({ success: false, error: 'Tipo de usuario no válido' });
  }

  try {
    const deleted = await SelectedModel.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'No encontrado' });
    }

    res.status(200).json({ success: true, data: deleted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/doctor/:id/delete', deleteItem(Doctor)); // Eliminar use
router.delete('/service/:id/delete', deleteItem(Service)); // Eliminar service
router.delete('/specialty/:id/delete', deleteItem(Specialty)); // Eliminar specialty

//bulk delete

router.post('/user/delete-bulk', deleteItemsBulk(User));
router.post('/doctor/delete-bulk', deleteItemsBulk(Doctor));
router.post('/specialty/delete-bulk', deleteItemsBulk(Specialty));
router.post('/permission/delete-bulk', deleteItemsBulk(Permission));
router.post('/role/delete-bulk', deleteItemsBulk(Role));
module.exports = router;

// router.post('/user/delete-bulk', async (req, res) => {
//   const { typo } = req.query;
//   const { ids = [] } = req.body;

//   const modelsMap = {
//     User,
//     Doctor,
//     Admin,
//     Director,
//     Paciente,
//   };

//   const SelectedModel = modelsMap[typo || 'User'];

//   if (!SelectedModel) {
//     return res
//       .status(400)
//       .json({ success: false, error: 'Tipo de usuario no válido' });
//   }

//   try {
//     const result = await SelectedModel.deleteMany({ _id: { $in: ids } });
//     res.status(200).json({ success: true, data: result });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// });
