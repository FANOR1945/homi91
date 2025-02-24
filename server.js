// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const nunjucks = require('nunjucks');
// const { connectDB } = require('./config/db');
// const crudRoutes = require('./routes/crudRoutes');
// const fs = require('fs');
// const chokidar = require('chokidar');
// const http = require('http'); // Para unificar Express y WebSocket
// const WebSocket = require('ws');

// const app = express();
// const port = process.env.PORT || 3000;
// app.use(express.static('public'));

// // Conectar a MongoDB
// connectDB();

// // Configurar Nunjucks para ver cambios en las plantillas
// nunjucks.configure('views', {
//   autoescape: true,
//   express: app,
//   watch: true, // Activa el seguimiento de cambios
// });

// // Crear servidor HTTP compartido entre Express y WebSocket
// const server = http.createServer(app);
// const wss = new WebSocket.Server({ server });

// // Manejar conexiones WebSocket
// wss.on('connection', (ws) => {
//   console.log('🔗 Cliente WebSocket conectado');
//   ws.send('Conexión establecida con WebSocket');
// });

// // Monitorear cambios en archivos y notificar a WebSocket
// chokidar
//   .watch(['./**/*.njk', './**/*.js', './**/*.css']) // Observa los archivos relevantes
//   .on('change', (file) => {
//     console.log(`📝 Archivo modificado: ${file}`);

//     // Enviar mensaje de recarga a los clientes conectados
//     wss.clients.forEach((client) => {
//       if (client.readyState === WebSocket.OPEN) {
//         console.log('Enviando mensaje de recarga a WebSocket');
//         client.send('reload');
//       }
//     });
//   });

// // Middleware
// app.use(express.json());
// app.use(cors());

// // Cargar rutas desde routes.json
// const routesData = JSON.parse(fs.readFileSync('routes.json'));

// // Ruta raíz
// app.get('/', (req, res) => {
//   const currentPath = req.path;
//   const homeRoute = routesData.routes.find((route) => route.path === '/');

//   // Pasar la ruta actual como parte del contexto a la vista
//   res.render(homeRoute.view, {
//     title: homeRoute.title,
//     routes: routesData.routes,
//     currentPath: currentPath, // Enviamos currentPath a la vista
//   });
// });

// // Rutas adicionales
// routesData.routes.forEach((route) => {
//   app.get(route.path, (req, res) => {
//     const currentPath = req.path;

//     // Renderizar la vista con currentPath
//     res.render(route.view, {
//       title: route.title,
//       routes: routesData.routes,
//       currentPath: currentPath, // Pasar currentPath aquí también
//     });
//   });
// });

// // Rutas CRUD
// app.use('/api', crudRoutes);

// // Iniciar servidor HTTP con Express y WebSocket en el mismo puerto
// server.listen(port, () => {
//   console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
//   console.log(`🔄 WebSocket escuchando en el mismo puerto`);
// });

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nunjucks = require('nunjucks');
const { connectDB } = require('./config/db');
const crudRoutes = require('./routes/crudRoutes');
const fs = require('fs');
const chokidar = require('chokidar');
const http = require('http'); // Para unificar Express y WebSocket
const WebSocket = require('ws');

const app = express();
const port = process.env.PORT || 3000;
app.use(express.static('public'));

// Conectar a MongoDB
connectDB();

// Configurar Nunjucks para ver cambios en las plantillas
nunjucks.configure('views', {
  autoescape: true,
  express: app,
  watch: true, // Activa el seguimiento de cambios
});

// Crear servidor HTTP compartido entre Express y WebSocket
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Manejar conexiones WebSocket
wss.on('connection', (ws) => {
  console.log('🔗 Cliente WebSocket conectado');
  ws.send('Conexión establecida con WebSocket');
});

// Monitorear cambios en archivos y notificar a WebSocket
chokidar
  .watch(['./views/**/*.njk', './public/js/**/*.js', './public/css/**/*.css']) // Observa solo carpetas relevantes
  .on('change', (file) => {
    console.log(`📝 Archivo cambiado: ${file}`);
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send('reload');
      }
    });
  });

// Middleware
app.use(express.json());
app.use(cors());

// Cargar rutas desde routes.json de forma segura
let routesData = { routes: [] };
try {
  routesData = JSON.parse(fs.readFileSync('routes.json', 'utf-8'));
} catch (error) {
  console.error('⚠️ Error al cargar routes.json:', error.message);
}

// Función para manejar respuestas en JSON o HTML
const handleRoute = (req, res, route) => {
  const currentPath = req.path;
  if (req.headers.accept?.includes('application/json')) {
    return res.json({
      title: route.title,
      path: route.path,
      routes: routesData.routes,
    });
  }
  return res.render(route.view, {
    title: route.title,
    routes: routesData.routes,
    currentPath,
  });
};

// Ruta raíz
app.get('/', (req, res) => {
  const homeRoute = routesData.routes.find((route) => route.path === '/');
  if (!homeRoute) return res.status(404).send('Ruta no encontrada');
  handleRoute(req, res, homeRoute);
});

// Rutas dinámicas desde routes.json
routesData.routes.forEach((route) => {
  app.get(route.path, (req, res) => handleRoute(req, res, route));
});

// Nueva API para devolver las rutas en JSON
app.get('/api/routes', (req, res) => {
  res.json({ routes: routesData.routes });
});

// Rutas CRUD
app.use('/api', crudRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  if (req.headers.accept?.includes('application/json')) {
    return res.status(404).json({ error: 'Ruta no encontrada' });
  }
  res.status(404).send('<h1>404 - Página no encontrada</h1>');
});

// Iniciar servidor HTTP con Express y WebSocket en el mismo puerto
server.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`🔄 WebSocket activo en el mismo puerto`);
});
