// closeParentMenus.js
/**
 * Cierra el submenú y propaga el cierre hasta el padre
 * @param {HTMLElement} element - Elemento hijo que activó el cierre.
 */
export function closeParentMenus(element) {
  let parent = element.parentElement;

  while (parent) {
    if (
      parent.tagName.toLowerCase() === 'div' &&
      parent.style.display === 'block'
    ) {
      parent.style.display = 'none';
    }

    const arrowIcon = parent.querySelector('span[style*="rotate(180deg)"]');
    if (arrowIcon) {
      arrowIcon.style.transform = 'rotate(0deg)';
    }

    parent = parent.parentElement;
  }
}
