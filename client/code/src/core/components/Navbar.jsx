import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@core/auth/AuthProvider';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem',
      background: '#1976d2',
      color: 'white',
    }}>
      <div>
        {user ? (
          <>
            <Link to="/dashboard" style={{ marginRight: '1rem', color: 'white' }}>Dashboard</Link>
            <Link to="/servicios" style={{ marginRight: '1rem', color: 'white' }}>Servicios</Link>
            <Link to="/especialidades" style={{ marginRight: '1rem', color: 'white' }}>Especialidades</Link>
            <Link to="/medicos" style={{ color: 'white' }}>Médicos</Link>
          </>
        ) : (
          <>
            <Link to="/" style={{ marginRight: '1rem', color: 'white' }}>Inicio</Link>
            <Link to="/about" style={{ marginRight: '1rem', color: 'white' }}>Acerca</Link>
            <Link to="/contact" style={{ marginRight: '1rem', color: 'white' }}>Contacto</Link>
            <Link to="/login" style={{ color: 'white' }}>Login</Link>
          </>
        )}
      </div>
      <div>
        {user && (
          <button onClick={logout} style={{ color: 'white', background: 'transparent', border: 'none', cursor: 'pointer' }}>
            Cerrar sesión
          </button>
        )}
      </div>
    </nav>
  );
}
