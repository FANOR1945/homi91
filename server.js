require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nunjucks = require('nunjucks');
const { connectDB } = require('./config/db');
const http = require('http');
const crypto = require('crypto');

const sessionMiddleware = require('./middlewares/sessionMiddleware');



const app = express();
const port = process.env.PORT || 3000;

// CORS con credenciales para cookies
app.use(cors({
  origin: [
    'http://5174.homidominio.ddns.net',
    'http://3000.homidominio.ddns.net',
    'http://5173.homidominio.ddns.net',
    'https://hood-priced-slide-ice.trycloudflare.com',
    'https://5174-fanor1945-homi91-fkilef20nhp.ws-us121.gitpod.io'
  ],
  credentials: true,
}));

// Sesión
app.use(sessionMiddleware);

// Parseo JSON y archivos estáticos
app.use(express.json());
app.use(express.static('public'));

// MongoDB
connectDB();

// Nunjucks
const env = nunjucks.configure('views', {
  autoescape: true,
  express: app,
  watch: true,
});
env.addFilter('tojson', obj => JSON.stringify(obj));

// Servidor HTTP + WebSocket
const server = http.createServer(app);
const setupWebSocket = require('./webSocket');
setupWebSocket(server);

// Middleware nonce (seguridad)
app.use((req, res, next) => {
  res.locals.nonce = crypto.randomBytes(16).toString('base64');
  next();
});

// Rutas de autenticación (ejemplo)


// Rutas API
const apiRoutes = require('./routes/apiRoutes');
 const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const accountRoutes = require('./routes/accountRoutes');
const crudRoutes = require('./routes/crudRoutes');
const pageRoutes = require('./routes/pageRoutes');

app.use('/api', apiRoutes,authRoutes, profileRoutes, accountRoutes, crudRoutes);
app.use(pageRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  if (req.session && req.session.user) {
    return res.redirect('/dashboard');
  }
  return res.redirect('/home');
});

// Manejo 404
app.use((req, res) => {
  if (req.headers.accept?.includes('application/json')) {
    return res.status(404).json({ error: 'Ruta no encontrada' });
  }
  res.status(404).send('<h1>404 - Página no encontrada</h1>');
});

// Iniciar servidor
server.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`🔄 WebSocket activo en el mismo puerto`);
});
