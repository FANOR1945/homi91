// Claves para localStorage
const STORAGE_KEYS = {
  PROVINCES: 'provinces_data',
  SPECIALTIES: 'specialties_data',
  APPOINTMENTS: 'appointments_data',
  UPCOMING: 'upcoming_appointments_data'
};

// Función para obtener datos de localStorage o usar valores por defecto
const getInitialData = (storageKey, defaultData) => {
  const storedData = localStorage.getItem(storageKey);
  return storedData ? JSON.parse(storedData) : [...defaultData];
};

// Inicializar colecciones con datos de localStorage o valores por defecto
let provincesCollection = getInitialData(STORAGE_KEYS.PROVINCES, [
  { id: 1, name: 'Potosí', patients: 420, doctors: 15, appointments: 180 },
  { id: 2, name: 'Tomas Frías', patients: 320, doctors: 8, appointments: 120 },
  { id: 3, name: 'Cornelio Saavedra', patients: 280, doctors: 6, appointments: 95 },
  { id: 4, name: 'Nor Chichas', patients: 210, doctors: 5, appointments: 75 },
  { id: 5, name: 'Sur Chichas', patients: 150, doctors: 4, appointments: 60 },
]);

let specialtiesCollection = getInitialData(STORAGE_KEYS.SPECIALTIES, [
  { id: 1, name: 'Cardiología', appointments: 40 },
  { id: 2, name: 'Pediatría', appointments: 35 },
  { id: 3, name: 'Ginecología', appointments: 30 },
  { id: 4, name: 'Traumatología', appointments: 25 },
  { id: 5, name: 'Dermatología', appointments: 20 },
]);

let appointmentsCollection = getInitialData(STORAGE_KEYS.APPOINTMENTS, [
  { id: 1, name: 'Lun', appointments: 45 },
  { id: 2, name: 'Mar', appointments: 52 },
  { id: 3, name: 'Mié', appointments: 48 },
  { id: 4, name: 'Jue', appointments: 60 },
  { id: 5, name: 'Vie', appointments: 55 },
  { id: 6, name: 'Sáb', appointments: 30 },
]);

let upcomingAppointmentsCollection = getInitialData(STORAGE_KEYS.UPCOMING, [
  { id: 1, patient: 'Juan Pérez', specialty: 'Cardiología', time: '09:00 AM', date: '15 May' },
  { id: 2, patient: 'María López', specialty: 'Pediatría', time: '10:30 AM', date: '15 May' },
  { id: 3, patient: 'Carlos Sánchez', specialty: 'Traumatología', time: '11:15 AM', date: '15 May' },
  { id: 4, patient: 'Ana Martínez', specialty: 'Ginecología', time: '02:00 PM', date: '15 May' },
]);

// Guardar datos en localStorage
const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Simulador de operaciones MongoDB con persistencia en localStorage
const db = {
  find: (collectionName) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let collection;
        switch (collectionName) {
          case 'provinces':
            collection = [...provincesCollection];
            break;
          case 'specialties':
            collection = [...specialtiesCollection];
            break;
          case 'appointments':
            collection = [...appointmentsCollection];
            break;
          case 'upcomingAppointments':
            collection = [...upcomingAppointmentsCollection];
            break;
          default:
            collection = [];
        }
        resolve(collection);
      }, 300);
    });
  },

  findById: (collectionName, id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let collection;
        switch (collectionName) {
          case 'provinces':
            collection = provincesCollection;
            break;
          case 'specialties':
            collection = specialtiesCollection;
            break;
          case 'appointments':
            collection = appointmentsCollection;
            break;
          case 'upcomingAppointments':
            collection = upcomingAppointmentsCollection;
            break;
          default:
            collection = [];
        }

        const result = collection.find(item => item.id === id) || null;
        resolve(result);
      }, 200);
    });
  },

  insertOne: (collectionName, document) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let collection;
        let storageKey;
        
        switch (collectionName) {
          case 'provinces':
            collection = provincesCollection;
            storageKey = STORAGE_KEYS.PROVINCES;
            break;
          case 'specialties':
            collection = specialtiesCollection;
            storageKey = STORAGE_KEYS.SPECIALTIES;
            break;
          case 'appointments':
            collection = appointmentsCollection;
            storageKey = STORAGE_KEYS.APPOINTMENTS;
            break;
          case 'upcomingAppointments':
            collection = upcomingAppointmentsCollection;
            storageKey = STORAGE_KEYS.UPCOMING;
            break;
          default:
            collection = [];
        }

        const newId = Math.max(...collection.map(item => item.id), 0) + 1;
        const newDocument = { ...document, id: newId };
        
        collection.push(newDocument);
        saveToStorage(storageKey, collection);
        resolve(newDocument);
      }, 400);
    });
  },

  updateById: (collectionName, id, update) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let collection;
        let storageKey;
        
        switch (collectionName) {
          case 'provinces':
            collection = provincesCollection;
            storageKey = STORAGE_KEYS.PROVINCES;
            break;
          case 'specialties':
            collection = specialtiesCollection;
            storageKey = STORAGE_KEYS.SPECIALTIES;
            break;
          case 'appointments':
            collection = appointmentsCollection;
            storageKey = STORAGE_KEYS.APPOINTMENTS;
            break;
          case 'upcomingAppointments':
            collection = upcomingAppointmentsCollection;
            storageKey = STORAGE_KEYS.UPCOMING;
            break;
          default:
            collection = [];
        }

        const index = collection.findIndex(item => item.id === id);
        if (index === -1) {
          resolve(null);
          return;
        }

        const updatedDoc = { ...collection[index], ...update };
        collection[index] = updatedDoc;
        saveToStorage(storageKey, collection);
        resolve(updatedDoc);
      }, 500);
    });
  },

  deleteById: (collectionName, id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let collection;
        let storageKey;
        
        switch (collectionName) {
          case 'provinces':
            collection = provincesCollection;
            storageKey = STORAGE_KEYS.PROVINCES;
            break;
          case 'specialties':
            collection = specialtiesCollection;
            storageKey = STORAGE_KEYS.SPECIALTIES;
            break;
          case 'appointments':
            collection = appointmentsCollection;
            storageKey = STORAGE_KEYS.APPOINTMENTS;
            break;
          case 'upcomingAppointments':
            collection = upcomingAppointmentsCollection;
            storageKey = STORAGE_KEYS.UPCOMING;
            break;
          default:
            collection = [];
        }

        const initialLength = collection.length;
        const newCollection = collection.filter(item => item.id !== id);
        
        switch (collectionName) {
          case 'provinces':
            provincesCollection = newCollection;
            break;
          case 'specialties':
            specialtiesCollection = newCollection;
            break;
          case 'appointments':
            appointmentsCollection = newCollection;
            break;
          case 'upcomingAppointments':
            upcomingAppointmentsCollection = newCollection;
            break;
        }

        saveToStorage(storageKey, newCollection);
        resolve(newCollection.length < initialLength);
      }, 400);
    });
  }
};

export default db;