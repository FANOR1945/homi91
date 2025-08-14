const session = require('express-session');

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || 'secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // true en producción con HTTPS
    sameSite: 'lax',
  },
});

module.exports = sessionMiddleware;
