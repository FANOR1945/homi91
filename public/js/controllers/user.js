import { debugLog } from '../debug.js'

export async function setupUserPage () {
  const container = document.getElementById('page-container')

  if (!container) {
    debugLog('⚠️ No se encontró el contenedor principal', 'warn')
    return
  }

  const rawData = container.dataset.action

  if (!rawData) {
    debugLog('⚠️ data-action está vacío o no definido', 'warn')
    return
  }

  try {
    const actionData = JSON.parse(rawData)
    debugLog(`📦 Datos cargados: ${JSON.stringify(actionData)}`, 'info')

    if (actionData.pageNjk === 'user') {
      const demoUsers = [
        { nombre: 'Juan', correo: 'juan@example.com' },
        { nombre: 'Ana', correo: 'ana@example.com' },
        { nombre: 'Luis', correo: 'luis@example.com' }
      ]

      const table = renderUserTable(demoUsers)
      container.appendChild(table)
    }
  } catch (err) {
    debugLog(`❌ Error al parsear data-action: ${err.message}`, 'error')
  }
}

export function renderUserTable (data = []) {
  debugLog('[renderUserTable] 🛠 Iniciando renderizado de tabla...', 'log')
  debugLog(
    `[renderUserTable] 📄 Datos recibidos: ${JSON.stringify(data)}`,
    'log'
  )

  const table = document.createElement('table')
  table.className = 'user-table'

  const thead = document.createElement('thead')
  thead.innerHTML = `
    <tr>
      <th>Nombre</th>
      <th>Correo</th>
    </tr>
  `
  table.appendChild(thead)
  debugLog('[renderUserTable] ✅ Encabezado creado.', 'info')

  const tbody = document.createElement('tbody')

  data.forEach((user, index) => {
    debugLog(
      `[renderUserTable] ➕ Fila ${index + 1}: ${JSON.stringify(user)}`,
      'log'
    )
    const row = document.createElement('tr')
    row.innerHTML = `
      <td>${user.nombre}</td>
      <td>${user.correo}</td>
    `
    tbody.appendChild(row)
  })

  table.appendChild(tbody)
  debugLog('[renderUserTable] ✅ Cuerpo completado.', 'info')
  debugLog('[renderUserTable] 📊 Tabla completa creada.', 'info')

  return table
}
