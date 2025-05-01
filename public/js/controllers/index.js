import { setupUserPage } from './user.js'
import { setupHomePage } from './home.js'
import { setupLoginPage } from './login.js'

// Centralizamos los controladores en un objeto
export const controllers = {
  '/about': setupHomePage,
  '/login': setupLoginPage,
  '/users': setupUserPage,
  '/permissions': setupIndexPage // Assigning the function reference
}
import { setTypeEndpoint, setApiSubItem } from '/js/actions/dispatchActions.js'
import { debugLog } from '../debug.js'

export function setupIndexPage () {
  const container = document.getElementById('data-container')

  if (!container) {
    debugLog('⚠️ No se encontró el contenedor #data-container', 'warn')
    return
  }

  const rawData = container.dataset.action
  if (!rawData) {
    debugLog('⚠️ data-action está vacío o no definido', 'warn')
    return
  }

  try {
    const actionData = JSON.parse(rawData)
    debugLog(
      `📦 Datos cargados en setupIndexPage: ${JSON.stringify(actionData)}`,
      'info'
    )

    const type = actionData?.typeEndpoint?.toLowerCase?.() || ''
    const subItem = actionData?.apiSubItem?.toLowerCase?.() || ''

    setTypeEndpoint(type)
    setApiSubItem(subItem)
  } catch (err) {
    debugLog(
      `❌ Error al parsear data-action en setupIndexPage: ${err.message}`,
      'error'
    )
  }
}
