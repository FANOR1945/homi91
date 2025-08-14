import React from 'react';

export default function Dashboard() {
  const cardStyle = {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem',
  };

  return (
    <div>
      <div style={cardStyle}>
        <h2>Dashboard</h2>
        <p>Bienvenido al panel de administración modular y personalizado.</p>
      </div>

      <div style={cardStyle}>
        <h3>Estadísticas rápidas</h3>
        <ul>
          <li>📈 Visitas hoy: 1,200</li>
          <li>👤 Usuarios nuevos: 320</li>
          <li>💵 Ingresos: $4,500</li>
        </ul>
      </div>

      <div style={cardStyle}>
        <h3>Tareas recientes</h3>
        <p>No hay tareas pendientes.</p>
      </div>
    </div>
  );
}
