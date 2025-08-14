// Componente genérico para vistas que no tengan componente específico
const GenericView = ({ title, path, layoutOpacity }) => (
  <main
    style={{
      padding: '1.5rem',
      marginTop: '60px',
      opacity: layoutOpacity,
      transition: 'opacity 0.5s ease-in-out',
    }}
  >
    <h2>{title}</h2>
    <p>
      Vista para la ruta: <strong>{path}</strong>
    </p>
  </main>
);
export default GenericView;
