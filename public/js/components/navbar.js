export function setupNavbar() {
  const menuIcon = document.getElementById('menu-icon');
  const menu = document.getElementById('menu');

  // Controlar el estilo del navbar y su color
  const navbar = document.getElementById('navbar');
  navbar.style.position = 'sticky';
  navbar.style.top = '0';
  navbar.style.width = '100%';

  navbar.style.backgroundColor = '#130242';
  navbar.style.textAlign = 'left';
  navbar.style.zIndex = '1000';

  // Controlar el estilo de los enlaces del navbar
  const links = navbar.getElementsByTagName('a');
  for (let link of links) {
    link.style.color = 'white';
    link.style.textDecoration = 'none';

    link.style.fontSize = '18px';
  }

  // Estilo de los elementos dentro del contenido
  const content = document.getElementById('content');

  content.style.textAlign = 'center';
  content.style.overflow = 'auto';
  //width

  content.style.maxHeight = 'calc(100vh - 250px)';

  // Estilo del footer
  const footer = document.getElementById('footer');
  footer.style.backgroundColor = '#222';
  footer.style.color = 'white';
  footer.style.textAlign = 'center';
  footer.style.padding = '10px';
  footer.style.position = 'fixed';
  footer.style.bottom = '0';
  footer.style.width = '100%';
  function adjustStyles() {
    navbar.style.padding = window.innerWidth <= 768 ? '15px' : '25px 15px';
    menuIcon.style.display = window.innerWidth <= 768 ? 'block' : 'none';

    for (let link of links) {
      link.style.margin = window.innerWidth <= 768 ? '0' : '0px 15px';
    }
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
