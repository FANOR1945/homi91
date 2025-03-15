export function createIcon(iconHTML, size = 30, color = '#fff') {
  const iconContainer = document.createElement('span');
  iconContainer.style.width = `${size}px`;
  iconContainer.style.height = `${size}px`;
  iconContainer.style.borderRadius = '50%'; // Forma circular
  iconContainer.style.backgroundColor = color; // Fondo del ícono
  iconContainer.style.display = 'flex';
  iconContainer.style.alignItems = 'center';
  iconContainer.style.justifyContent = 'center';
  iconContainer.style.marginRight = '10px'; // Espaciado entre el icono y el texto
  iconContainer.style.fontSize = `${size * 0.6}px`; // Tamaño del ícono

  iconContainer.innerHTML = iconHTML ? iconHTML : ''; // Asigna el ícono si está presente

  return iconContainer;
}
