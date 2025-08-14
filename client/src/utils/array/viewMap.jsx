import GenericView from "../../pages/generic/GenericView";
import About from "../../pages/public/About";
import Contact from "../../pages/public/Contact";
import Home from "../../pages/public/Home";
import Login from "../../pages/public/Login";
import Register from "../../pages/public/Register";

// Mapeo de vistas para las rutas conocidas
export const viewsMap = {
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
