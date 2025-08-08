require('dotenv').config()
const express = require('express')
const cors = require('cors')
const session = require('express-session')
const nunjucks = require('nunjucks')
const { connectDB } = require('./config/db')
const http = require('http')
const crypto = require('crypto')

// Inicializar Express
const app = express()
const port = process.env.PORT || 3000

// Configurar CORS para permitir peticiones desde frontend con cookies
app.use(cors({
  origin: 'https://5173-fanor26-nodejsnunjucks-f6hfbuujq5j.ws-us120.gitpod.io', // Cambia por URL frontend
  credentials: true
}))

// Configurar sesiones
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,          // Cambia a true si usas HTTPS en producción
    sameSite: 'lax'         // O 'none' si usas HTTPS y dominios cruzados
  }
}))

// Middleware para parsear JSON y archivos estáticos
app.use(express.json())
app.use(express.static('public'))

// Conectar a MongoDB
connectDB()

// Configurar Nunjucks
const env = nunjucks.configure('views', {
  autoescape: true,
  express: app,
  watch: true
})

env.addFilter('tojson', obj => JSON.stringify(obj))

// Crear servidor HTTP para Express y WebSocket
const server = http.createServer(app)

// Importar y configurar WebSocket
const setupWebSocket = require('./webSocket')
setupWebSocket(server)

// Middleware para nonce (seguridad)
app.use((req, res, next) => {
  res.locals.nonce = crypto.randomBytes(16).toString('base64')
  next()
})

// Rutas (importar y usar tus rutas aquí)
const apiRoutes = require('./routes/apiRoutes')
const authRoutes = require('./routes/authRoutes')
const profileRoutes = require('./routes/profileRoutes')
const accountRoutes = require('./routes/accountRoutes')
const crudRoutes = require('./routes/crudRoutes')
const pageRoutes = require('./routes/pageRoutes')

app.use('/api', apiRoutes, authRoutes, profileRoutes, accountRoutes, crudRoutes)
app.use(pageRoutes)

// Rutas raíz y manejo de 404
app.get('/', (req, res) => {
  if (req.session && req.session.user) {
    return res.redirect('/dashboard')
  } else {
    return res.redirect('/home')
  }
})

app.use((req, res) => {
  if (req.headers.accept?.includes('application/json')) {
    return res.status(404).json({ error: 'Ruta no encontrada' })
  }
  res.status(404).send('<h1>404 - Página no encontrada</h1>')
})

// Iniciar servidor
server.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`)
  console.log(`🔄 WebSocket activo en el mismo puerto`)
})
