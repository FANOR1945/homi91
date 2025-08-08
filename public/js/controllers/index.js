// controllers/renderers.js

import { renderHome } from './home.js'
// import { renderAboutSections } from './about.js'
import { renderLogin } from './login.js'
// import { renderDashboardWidget } from './dashboard.js'

export const renderers = {
  home: renderHome,
  // about: renderAboutSections,
  login: renderLogin
  // dashboard: renderDashboardWidget
  // añade nuevas claves ↔ funciones aquí según necesites
}
