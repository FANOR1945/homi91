import React, { useState, useEffect } from 'react';

// Componentes para vistas básicas
const Home = () => <div><h2>Inicio</h2><p>Bienvenido a la página de inicio.</p></div>;
const About = () => <div><h2>Sobre Nosotros</h2><p>Esta es la página Sobre Nosotros.</p></div>;
const Contact = () => <div><h2>Contacto</h2><p>Formulario o info de contacto aquí.</p></div>;
const Login = () => <div><h2>Iniciar Sesión</h2><p>Formulario para iniciar sesión.</p></div>;
const Register = () => <div><h2>Registrarse</h2><p>Formulario para registro.</p></div>;
const NotFound = () => <div><h2>No Encontrado</h2><p>Ruta no encontrada.</p></div>;

// Componente genérico para vistas que no tengan componente específico
const GenericView = ({ title, path }) => (
  <div>
    <h2>{title}</h2>
    <p>Vista para la ruta: <strong>{path}</strong></p>
  </div>
);

// Mapeo de vistas para las rutas conocidas
const viewsMap = {
  'pages/publicPages/home.njk': Home,
  'pages/publicPages/about.njk': About,
  'pages/publicPages/contact.njk': Contact,
  'pages/publicPages/login.njk': Login,
  'pages/publicPages/register.njk': Register,
  // Las demás vistas usan el genérico (puedes agregar específicas si las creas)
  'pages/specialty.njk': (props) => <GenericView title="Especialidades" path="/specialites" {...props} />,
  'pages/service.njk': (props) => <GenericView title="Servicios" path="/services" {...props} />,
  'pages/practives.njk': (props) => <GenericView title="Prácticas" path="/practices" {...props} />,
  'pages/doctors.njk': (props) => <GenericView title="Médicos" path="/doctors" {...props} />,
  'pages/privatePages/dashboard.njk': (props) => <GenericView title="Dashboard" path="/dashboard" {...props} />,
  'pages/privatePages/config.njk': (props) => <GenericView title="Configuración" path="/configuration" {...props} />,
  'pages/privatePages/profile.njk': (props) => <GenericView title="Perfil" path="/config/profile" {...props} />,
  'pages/privatePages/config/one.njk': (props) => <GenericView title="Análisis General" path="/config/profile/upload" {...props} />,
  'pages/privatePages/config/two.njk': (props) => <GenericView title="Detalles del Análisis" path="/dashboard/overview/analytics/details" {...props} />,
  'pages/privatePages/uploadProfile.njk': (props) => <GenericView title="Tendencias del Análisis" path="/dashboard/overview/analytics/trends" {...props} />,
  'pages/privatePages/config/settings.njk': (props) => <GenericView title="Settings" path="/dashboard/overview/summary" {...props} />,
  'pages/privatePages/personalization.njk': (props) => <GenericView title="Personalization" path="/dashboard/overview/personalization" {...props} />,
  'dashboard_settings_preferences.njk': (props) => <GenericView title="Preferencias" path="/dashboard/settings/preferences" {...props} />,
  'dashboard_settings_preferences_notifications.njk': (props) => <GenericView title="Notificaciones" path="/dashboard/settings/preferences/notifications" {...props} />,
  'dashboard_settings_preferences_language.njk': (props) => <GenericView title="Idioma" path="/dashboard/settings/preferences/language" {...props} />,
  'pages/privatePages/role.njk': (props) => <GenericView title="Roles" path="/roles" {...props} />,
  'pages/privatePages/permission.njk': (props) => <GenericView title="Permisos" path="/permissions" {...props} />,
  'pages/privatePages/account.njk': (props) => <GenericView title="Cuentas" path="/accounts" {...props} />,
  'pages/privatePages/users/user.njk': (props) => <GenericView title="Usuarios" path="/users" {...props} />,
  'pages/privatePages/users/admin.njk': (props) => <GenericView title="Administrador" path="/users/admin" {...props} />,
  'pages/privatePages/users/chiefMedical.njk': (props) => <GenericView title="Jefe Médico" path="/users/chiefMedical" {...props} />,
  'pages/privatePages/users/patiente.njk': (props) => <GenericView title="Paciente" path="/users/patients" {...props} />,
  // Nota: 'pages/doctors.njk' está duplicado en JSON pero se puede usar el mismo componente
};

// Sidebar del menú con rutas y subrutas
function SidebarMenu({ routes, activePath, setActivePath }) {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (path) => {
    setOpenMenus(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const renderRoutes = (routes, level = 0) => {
    return routes.map(route => {
      const hasSubroutes = route.subroutes && route.subroutes.length > 0;
      const isOpen = openMenus[route.path];
      const isActive = activePath === route.path;

      return (
        <div key={route.path} style={{ paddingLeft: 20 * level, marginBottom: 5 }}>
          <div
            onClick={() => {
              if (hasSubroutes) {
                toggleMenu(route.path);
              } else {
                setActivePath(route.path);
              }
            }}
            style={{
              padding: '8px 12px',
              cursor: 'pointer',
              backgroundColor: isActive ? '#2980b9' : '#34495e',
              color: 'white',
              borderRadius: 4,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              userSelect: 'none',
              fontWeight: isActive ? 'bold' : 'normal'
            }}
          >
            <span>{route.title}</span>
            {hasSubroutes && (
              <span style={{ fontSize: 12 }}>
                {isOpen ? '▼' : '▶'}
              </span>
            )}
          </div>

          {hasSubroutes && isOpen && (
            <div>
              {renderRoutes(route.subroutes, level + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <nav style={{
      width: '280px',
      backgroundColor: '#2c3e50',
      paddingTop: '20px',
      overflowY: 'auto',
      height: '100vh',
      boxSizing: 'border-box'
    }}>
      <h2 style={{ color: 'white', textAlign: 'center', marginBottom: 20 }}>Menú</h2>
      {renderRoutes(routes)}
    </nav>
  );
}

function App() {
  const [routes, setRoutes] = useState([]);
  const [error, setError] = useState(null);
  const [activePath, setActivePath] = useState('');

  // Cargar rutas desde la API
  useEffect(() => {
    fetch('https://5000-fanor26-nodejsnunjucks-f6hfbuujq5j.ws-us120.gitpod.io/api/routes', {
      credentials: 'include'
    })
      .then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then(data => {
        setRoutes(data.routes);
        if (data.routes.length > 0) setActivePath(data.routes[0].path);
      })
      .catch(err => {
        setError(err.message);
        console.error('Error al obtener rutas:', err);
      });
  }, []);

  // Buscar ruta activa recursivamente (incluye subrutas)
  const findRoute = (routesList, path) => {
    for (const r of routesList) {
      if (r.path === path) return r;
      if (r.subroutes) {
        const subFound = findRoute(r.subroutes, path);
        if (subFound) return subFound;
      }
    }
    return null;
  };

  // Renderizar contenido según ruta activa
  const renderContent = () => {
    if (!activePath) return <p>Selecciona una ruta del menú.</p>;
    const route = findRoute(routes, activePath);
    if (!route) return <NotFound />;

    const ViewComponent = viewsMap[route.view];
    if (!ViewComponent) return <GenericView title={route.title} path={route.path} />;

    return <ViewComponent />;
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar */}
      {error ? (
        <div style={{ padding: 10, color: 'red' }}>Error: {error}</div>
      ) : (
        <SidebarMenu
          routes={routes}
          activePath={activePath}
          setActivePath={setActivePath}
        />
      )}

      {/* Contenido principal */}
      <main style={{
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#042b35ff',
        color: 'white',
        overflowY: 'auto'
      }}>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
