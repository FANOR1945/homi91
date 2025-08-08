// controllers/pageSetup.js
import { renderers } from './index.js'

export function setupPage () {
  const container = document.getElementById('page-container')
  if (!container) return console.warn('No hay contenedor')

  const raw = container.dataset.action
  if (!raw) return console.warn('data-action vacío')

  let cfg
  try {
    cfg = JSON.parse(raw)
  } catch (err) {
    return console.error('JSON inválido en data-action:', raw)
  }

  const { pageNjk } = cfg
  const renderFn = renderers[pageNjk]
  if (typeof renderFn !== 'function') {
    return console.warn(`No hay renderer para "${pageNjk}"`)
  }

  // Ejecuta el renderer pasando el nodo
  renderFn(container)
}
