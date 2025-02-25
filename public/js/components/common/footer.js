export function setupFooter(isPublic = false) {
  const footer = document.getElementById('footer');

  // Estilos generales del footer
  footer.style.backgroundColor = '#130242';
  footer.style.color = 'white';
  footer.style.textAlign = 'center';
  footer.style.fontSize = '14px';
  footer.style.borderTop = '1px solid #3f51b5';
  footer.style.padding = '20px 0'; // Añadido padding para separar del contenido

  // Crear un contenedor principal (envolver todo el contenido del footer)
  const footerContainer = document.createElement('div');
  footerContainer.style.maxWidth = '1200px'; // Controlar el ancho máximo
  footerContainer.style.margin = '0 auto'; // Centrar el contenido
  footerContainer.style.display = 'flex';
  footerContainer.style.flexWrap = 'wrap';
  footerContainer.style.justifyContent = 'center';
  footerContainer.style.gap = '20px'; // Espacio entre columnas

  // Determinar los textos para el footer según isPublic
  const footerTextArray = isPublic
    ? [
        '© 2022 My Website. All rights reserved.',
        'Privacy Policy',
        'Terms of Service',
        'Contact Us',
        'About Us',
      ]
    : [
        'Download',
        'View Statistics',
        'Privacy Settings',
        'Admin Dashboard',
        'Log Out',
      ];

  // Mapear el array y crear las columnas
  footerTextArray.map((text) => {
    const column = document.createElement('div');
    column.style.padding = '10px';
    column.style.flex = '1 1 200px'; // Flex para hacer que las columnas sean adaptables

    // Si es público, crear links, si no es público, solo texto
    if (isPublic) {
      const link = document.createElement('a');
      link.href = '#'; // Puedes cambiar el href por las URLs correctas
      link.textContent = text;
      link.style.color = 'white';
      link.style.textDecoration = 'none'; // Para que no tenga subrayado
      column.appendChild(link);
    } else {
      column.textContent = text;
    }

    footerContainer.appendChild(column);
  });

  // Añadir el contenedor de columnas dentro del footer
  footer.appendChild(footerContainer);

  // Estilos de la posición del footer
  footer.style.position = 'sticky';
  footer.style.bottom = '0';

  // Cambié 'sticky' por 'relative'
  footer.style.width = '100%';
  footer.style.zIndex = '1000';
}
