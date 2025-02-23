export function setupNavbar() {
  const menuIcon = document.getElementById('menu-icon');
  const menu = document.getElementById('menu');
  const navbar = document.getElementById('navbar');

  navbar.style.position = 'sticky';
  navbar.style.top = '0';
  navbar.style.width = '100%';
  navbar.style.backgroundColor = '#130242';
  navbar.style.textAlign = 'left';
  navbar.style.zIndex = '1000';

  const links = navbar.getElementsByTagName('a');
  for (let link of links) {
    link.style.color = 'white';
    link.style.textDecoration = 'none';
    link.style.fontSize = '18px';
  }

  menuIcon.addEventListener('click', function () {
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  });

  window.addEventListener('scroll', function () {
    navbar.style.backgroundColor = window.scrollY > 50 ? '#222' : '#333';
  });
}
