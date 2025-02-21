export function setupNavbar() {
  const menuIcon = document.getElementById('menu-icon');
  const menu = document.getElementById('menu');

  // Controlar el estilo del navbar y su color
  const navbar = document.getElementById('navbar');
  navbar.style.position = 'sticky';
  navbar.style.top = '0';
  navbar.style.width = '100%';
  navbar.style.backgroundColor = 'transparent';
  navbar.style.textAlign = 'left';
  navbar.style.zIndex = '1000';

  // Controlar el estilo de los enlaces del navbar
  const links = navbar.getElementsByTagName('a');
  for (let link of links) {
    link.style.color = 'white';
    link.style.textDecoration = 'none';
    link.style.fontSize = '18px';
  }

  // Estilo del contenido
  const content = document.getElementById('content');
  content.style.marginTop = '10vh'; // Dejar espacio para el navbar
  content.style.marginBottom = '10vh'; // Dejar espacio para el footer
  content.style.textAlign = 'center';
  content.style.backgroundColor = 'yellowGreen';
  content.style.display = 'flex';
  content.style.flexDirection = 'column';
  content.style.justifyContent = 'center'; // Centrar el contenido verticalmente
  content.style.alignItems = 'center'; // Centrar el contenido horizontalmente

  // Hacer el contenido desplazable si excede el 60vh
  function adjustContentHeight() {
    const contentHeight = content.scrollHeight;

    if (window.innerHeight * 0.6 < contentHeight) {
      content.style.overflowY = 'auto';
      content.style.maxHeight = '60vh'; // Limitar altura máxima del contenido
    } else {
      content.style.overflowY = 'hidden'; // No mostrar barra de desplazamiento si no es necesario
      content.style.maxHeight = 'none'; // No limitar la altura
    }
  }

  // Estilo del footer
  const footer = document.getElementById('footer');
  footer.style.position = 'sticky';
  footer.style.bottom = '0';
  footer.style.backgroundColor = '#222';
  footer.style.color = 'white';
  footer.style.textAlign = 'center';
  footer.style.padding = '10px';
  footer.style.width = '100%';

  footer.style.zIndex = '10';

  function adjustStyles() {
    navbar.style.padding = window.innerWidth <= 768 ? '15px' : '25px 15px';
    menuIcon.style.display = window.innerWidth <= 768 ? 'block' : 'none';

    for (let link of links) {
      link.style.margin = window.innerWidth <= 768 ? '0' : '0px 15px';
    }

    // Llamar a la función de ajuste de altura del contenido
    adjustContentHeight();
  }

  menuIcon.addEventListener('click', function () {
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  });

  window.addEventListener('scroll', function () {
    navbar.style.backgroundColor = window.scrollY > 50 ? '#222' : '#333';
  });

  adjustStyles();
  window.addEventListener('resize', adjustStyles);
}
