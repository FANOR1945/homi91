import { setupNavbar } from '../components/common/navbar.js';

export function adjustStyles() {
  const navbar = document.getElementById('navbar');
  const menu = document.getElementById('menu');
  const menuIcon = document.getElementById('menu-icon');
  const links = menu.getElementsByTagName('a');

  navbar.style.padding = window.innerWidth <= 768 ? '15px' : '25px 15px';
  menuIcon.style.display = window.innerWidth <= 768 ? 'block' : 'none';

  for (let link of links) {
    link.style.margin = window.innerWidth <= 768 ? '0' : '0px 15px';
  }
}

export function adjustContentHeight() {
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  const content = document.getElementById('content');

  if (navbar && footer && content) {
    const navbarHeight = navbar.offsetHeight;
    const footerHeight = footer.offsetHeight;
    const availableHeight = window.innerHeight - (navbarHeight + footerHeight);

    content.style.height = `${availableHeight}px`;
    content.style.overflow = 'auto';
  }
}

export function adjustDynamicHeight(contentId, elementsToSubtract) {
  const content = document.getElementById(contentId);
  if (!content) return;

  let totalHeightToSubtract = 0;

  elementsToSubtract.forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      totalHeightToSubtract += element.offsetHeight;
    }
  });

  const availableHeight = window.innerHeight - totalHeightToSubtract;
  content.style.height = `${availableHeight}px`;
  content.style.overflow = 'auto';
}

export async function fetchRoutes() {
  try {
    const response = await fetch('/api/routes');
    const data = await response.json();
    console.log('data', data);

    // Pasar las rutas a loadRoutes
    setupNavbar(data.routes);
  } catch (error) {
    console.error('❌ Error al cargar rutas desde la API:', error);
  }
}

