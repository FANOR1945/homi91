export function adjustStyles() {
  const navbar = document.getElementById('navbar');
  const menuIcon = document.getElementById('menu-icon');
  const links = navbar.getElementsByTagName('a');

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
