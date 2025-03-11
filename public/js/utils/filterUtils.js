// Función para filtrar los datos de un item
export function filterItemData(item, fieldsToFilter) {
  return Object.keys(item).filter((key) => !fieldsToFilter.includes(key));
}
