const express = require('express');
const router = express.Router();
const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
  deleteSubItem,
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

// router.delete('/roles/:id/:subId/permisos', deleteSubItem(Role, 'permisos'));
// // Rutas CRUD

// router.delete('/:id/:subId', deleteSubItem(User, 'roles'));
router.delete('/:id/:subId', async (req, res) => {
  const { type, field } = req.query;

  const modelsMap = {
    Role,
    User,
    Doctor,
    Admin,
    Director,
    Paciente,
  };

  const Model = modelsMap[type];

  if (!Model || !field) {
    return res.status(400).json({
      success: false,
      error: 'Tipo de modelo o campo (field) no válido',
    });
  }

  const handler = deleteSubItem(Model, field);
  return handler(req, res);
});

router.get('/getAll', async (req, res) => {
  const { type } = req.query;

  const modelsMap = {
    User,
    Doctor,
    Admin,
    Director,
    Paciente,
    Account,
    Role,
    Permission,
    Specialty,
    Service,
    Schedule,
    Appointment,
    HistoryClinic,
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
    Account: [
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
    ],
    Specialty: ['servicios'],
    Role: ['permisos'],
  };

  const SelectedModel = modelsMap[type];

  if (!SelectedModel) {
    return res.status(400).json({
      success: false,
      error: 'Tipo de modelo no válido',
    });
  }

  const refFields = refMap[type] || [];

  const handler = getAllItems(SelectedModel, refFields);
  return handler(req, res);
});
router.delete('/:id', (req, res, next) => {
  const { type } = req.query;

  const modelsMap = {
    User,
    Doctor,
    Admin,
    Director,
    Paciente,
    Account,
    Role,
    Permission,
    Specialty,
    Service,
    Schedule,
    Appointment,
    HistoryClinic,
  };

  const SelectedModel = modelsMap[type];

  if (!SelectedModel) {
    return res.status(400).json({
      success: false,
      error: 'Tipo de modelo no válido',
    });
  }

  // Usamos el middleware deleteItem dinámicamente
  return deleteItem(SelectedModel)(req, res, next);
});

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

//bulk delete

router.post('/delete-bulk', (req, res, next) => {
  const { type } = req.query;

  const modelsMap = {
    User,
    Doctor,
    Admin,
    Director,
    Paciente,
    Account,
    Role,
    Permission,
    Specialty,
    Service,
    Schedule,
    Appointment,
    HistoryClinic,
  };

  const SelectedModel = modelsMap[type];

  if (!SelectedModel) {
    return res.status(400).json({
      success: false,
      error: 'Tipo de modelo no válido',
    });
  }

  return deleteItemsBulk(SelectedModel)(req, res, next);
});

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
