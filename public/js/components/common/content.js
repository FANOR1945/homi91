// setupContent.js
export function setupContent() {
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');

  const navbarHeight = navbar ? navbar.offsetHeight : 0;
  const footerHeight = footer ? footer.offsetHeight : 0;

  // Calcular altura disponible
  const availableHeight = window.innerHeight + (navbarHeight - footerHeight);

  const content = document.getElementById('content');
  //overflow
  content.style.overflow = 'auto';
  content.style.bottom = '0';
  // Centering content
  // content.style.display = 'flex';
  // content.style.justifyContent = 'center';
  // content.style.alignItems = 'center';
  // content.style.flexDirection = 'column';
  // content.style.fontSize = '24px';
  // content.style.color = 'white';
  // content.style.fontWeight = 'bold';
  // content.style.lineHeight = '1.5';
  // content.style.letterSpacing = '0.1em';
  // content.style.textTransform = 'uppercase';
  // content.style.cursor = 'pointer';
  // content.style.borderRadius = '5px';
  // content.style.border = '1px solid #3f51b5';
  content.style.textAlign = 'center';
  content.style.backgroundColor = 'red';
  content.style.padding = '0px 10px';
}
