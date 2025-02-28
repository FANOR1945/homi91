require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nunjucks = require('nunjucks');
const { connectDB } = require('./config/db');

const http = require('http');
const WebSocket = require('ws');
const chokidar = require('chokidar');
// Configurar sesiones
const sessionConfig = require('./config/sessionConfig');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const apiRoutes = require('./routes/apiRoutes');
const crudRoutes = require('./routes/crudRoutes');
const pageRoutes = require('./routes/pageRoutes');
const { verifyToken } = require('./utils/authUtils');

// Inicializar Express
const app = express();
const port = process.env.PORT || 3000;

// Configurar sesiones
app.use(sessionConfig());

// Configurar middleware
app.use(express.static('public'));
app.use(express.json());
app.use(cors());

// Conectar a MongoDB
connectDB();

// Configurar Nunjucks
nunjucks.configure('views', {
  autoescape: true,
  express: app,
  watch: true,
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
  .watch(['./views/**/*.njk', './public/js/**/*.js', './public/css/**/*.css'])
  .on('change', (file) => {
    console.log(`📝 Archivo cambiado: ${file}`);
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send('reload');
      }
    });
  });
app.get('/', (req, res) => {
  if (req.session && req.session.user) {
    return res.redirect('/dashboard');
  } else {
    return res.redirect('/home');
  }
});
// Usar rutas modularizadas
app.use('/api', apiRoutes, authRoutes, crudRoutes); // API de rutas

app.use(pageRoutes); // Rutas dinámicas
// Middleware para agregar tiempo restante de sesión en cada respuesta
app.use((req, res, next) => {
  if (req.session && req.session.cookie && req.session.cookie.expires) {
    const currentTime = new Date();
    const remainingTime = req.session.cookie.expires - currentTime;
    res.locals.remainingSessionTime = remainingTime; // Guardamos en locals para acceso en plantillas
  }
  next();
});

// Endpoint para obtener el tiempo restante de la sesión
app.get('/session-time', (req, res) => {
  if (req.session && req.session.cookie && req.session.cookie.expires) {
    const currentTime = new Date();
    const remainingTime = req.session.cookie.expires - currentTime;
    return res.json({ remainingSessionTime: remainingTime });
  } else {
    return res.status(401).json({ error: 'Sesión no encontrada' });
  }
});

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
