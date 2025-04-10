export function renderTreeViewer(state) {
  const container = document.createElement('div');
  container.className = 'tree-viewer-container';
  container.style.cssText = `
    position: fixed;
    top: 0;
    right: 0;
    z-index: 9999;
  `;

  // Botón para abrir/cerrar el panel en la parte inferior derecha
  const toggleButton = document.createElement('button');
  toggleButton.textContent = '🌳 Estado';
  toggleButton.style.cssText = `
    position: fixed;
    bottom: 10px;  /* Cambio aquí para colocar el botón en la parte inferior */
    right: 10px;
    background: #ffcc00;
    color: #1e1e1e;
    font-family: monospace;
    padding: 10px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    z-index: 10000;  /* Asegura que el botón esté encima de otros elementos */
  `;

  // Contenedor que mantendrá el árbol de estado
  const treeContainer = document.createElement('div');
  treeContainer.className = 'tree-viewer';
  treeContainer.style.cssText = `
    width: 300px;
    height: 100%;
    overflow: auto;
    background: #1e1e1e;
    color: #dcdcdc;
    font-family: monospace;
    font-size: 12px;
    padding: 10px;
    display: none; /* Inicialmente oculto */
  `;

  // Crear el árbol de estado
  treeContainer.appendChild(createNodeElement(state));

  // Agregar el botón y el contenedor de árbol al contenedor principal
  container.appendChild(toggleButton);
  container.appendChild(treeContainer);

  // Escuchar clics en el botón para abrir/cerrar el árbol
  toggleButton.addEventListener('click', () => {
    const isOpen = treeContainer.style.display === 'block';
    treeContainer.style.display = isOpen ? 'none' : 'block';
    toggleButton.textContent = isOpen ? '🌳 Estado' : '🌳 Cerrar';
  });

  // Agregar el contenedor principal al body
  document.body.appendChild(container);
}

// Función recursiva para crear los nodos del árbol
function createNodeElement(obj, keyName = null) {
  const wrapper = document.createElement('div');

  const isObject = typeof obj === 'object' && obj !== null;
  const isArray = Array.isArray(obj);

  if (isObject) {
    const summary = document.createElement('div');
    summary.style.cursor = 'pointer';
    summary.style.margin = '2px 0';

    const toggle = document.createElement('span');
    toggle.textContent = '▶ ';
    toggle.style.color = '#ffcc00';

    const label = document.createElement('span');
    label.textContent = `${keyName !== null ? keyName + ': ' : ''}${
      isArray ? '[...]' : '{...}'
    }`;

    summary.appendChild(toggle);
    summary.appendChild(label);

    const childContainer = document.createElement('div');
    childContainer.style.marginLeft = '10px';
    childContainer.style.display = 'none';

    for (const key in obj) {
      const child = createNodeElement(obj[key], key);
      childContainer.appendChild(child);
    }

    summary.addEventListener('click', () => {
      const isOpen = childContainer.style.display === 'block';
      childContainer.style.display = isOpen ? 'none' : 'block';
      toggle.textContent = isOpen ? '▶ ' : '▼ ';
    });

    wrapper.appendChild(summary);
    wrapper.appendChild(childContainer);
  } else {
    const leaf = document.createElement('div');
    leaf.textContent = `${
      keyName !== null ? keyName + ': ' : ''
    }${JSON.stringify(obj)}`;
    wrapper.appendChild(leaf);
  }

  return wrapper;
}
