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

// 1️⃣ Crear servidor HTTP compartido entre Express y WebSocket
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// 2️⃣ Manejar conexiones WebSocket
wss.on('connection', (ws) => {
  console.log('🔗 Cliente WebSocket conectado');
  ws.send('Conexión establecida con WebSocket');
});

// 3️⃣ Monitorear cambios en archivos y notificar a WebSocket
chokidar
  .watch(['./**/*.njk', './**/*.js', './**/*.css'])
  .on('change', (file) => {
    console.log(`📝 Archivo modificado: ${file}`);

    // Enviar mensaje de recarga a los clientes conectados
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send('reload');
      }
    });
  });

// 4️⃣ Configurar Nunjucks
nunjucks.configure('views', {
  autoescape: true,
  express: app,
});

// 5️⃣ Middleware
app.use(express.json());
app.use(cors());

// 6️⃣ Cargar rutas desde routes.json
const routesData = JSON.parse(fs.readFileSync('routes.json'));

// Ruta raíz
app.get('/', (req, res) => {
  // Obtener la ruta actual
  const currentPath = req.path;

  const homeRoute = routesData.routes.find((route) => route.path === '/');

  // Pasar la ruta actual como parte del contexto a la vista
  res.render(homeRoute.view, {
    title: homeRoute.title,
    routes: routesData.routes,
    currentPath: currentPath, // Enviamos currentPath a la vista
  });
});

// Rutas adicionales
routesData.routes.forEach((route) => {
  app.get(route.path, (req, res) => {
    // Obtener la ruta actual para cada una
    const currentPath = req.path;

    // Renderizar la vista con currentPath
    res.render(route.view, {
      title: route.title,
      routes: routesData.routes,
      currentPath: currentPath, // Pasar currentPath aquí también
    });
  });
});

//routes
app.use('/api', crudRoutes);
// 7️⃣ Iniciar servidor HTTP con Express y WebSocket en el mismo puerto
server.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`🔄 WebSocket escuchando en el mismo puerto`);
});
