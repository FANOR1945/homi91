
// export const defaultRoutes = [
//   {
//     icon: 'layout-dashboard',
//     label: 'Dahsboard',
//     path: '/dashboard',
//     children: [
//       {
//         icon: 'bar-chart-2',
//         label: 'Analytics',
//         path: '/dashboard/analytics',
//       },
//       {
//         icon: 'file-text',
//         label: 'Reports',
//         path: '/dashboard/reports',
//         children: [
//           { icon: 'calendar', label: 'Monthly', path: '/dashboard/reports/monthly' },
//           { icon: 'calendar', label: 'Annual', path: '/dashboard/reports/annual' },
//         ],
//       },
//     ],
//   },
//   {
//     icon: 'user',
//     label: 'PerfilZ',
//     path: '/profile',
//   },
//   {
//     icon: 'settings',
//     label: 'Configuración',
//     path: '/settings',
//   },


// ];





export const defaultRoutes = [
  {
    path: "/home",
    label: "inicio",
    icon: "home",
    private: false,
    children: [
      {
        path: "/specialites",
        label: "Especialidades",
        icon: "stethoscope",
        private: false,
      },
      {
        path: "/services",
        label: "Servicios",
        icon: "card-sim",
        private: false,
      },
      {
        path: "/practices",
        label: "Prácticas",
        icon: "clipboard",
        private: false,
      },
      {
        path: "/doctors",
        label: "Médicos",
        icon: "user-check",
        private: false,
      },
    ],
  },
  {
    path: "/about",
    label: "Sobre Nosotros",
    icon: "info",
    private: false,
  },
  {
    path: "/contact",
    label: "Contacto",
    icon: "phone",
    private: false,
  },
  {
    path: "/login",
    label: "Iniciar Sesion",
    icon: "log-in",
    private: false,
  },
  {
    path: "/register",
    label: "Registrarse",
    icon: "user-plus",
    private: false,
  },
  {
    path: "/dashboard",
    label: "Dashboard",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor", "director", "paciente"],
  },
  {
    path: "/configuration",
    label: "Configuración",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor"],
    children: [
      {
        path: "/config/profile",
        label: "Perfil",
        icon: "layout-dashboard",
        private: true,
        roleAlias: ["administrador", "doctor"],
        children: [
          {
            path: "/config/profile/upload",
            label: "Análisis General",
            icon: "layout-dashboard",
            private: true,
            roleAlias: ["administrador", "doctor"],
            children: [
              {
                path: "/dashboard/overview/analytics/details",
                label: "Detalles del Análisis",
                icon: "layout-dashboard",
                private: true,
                roleAlias: ["administrador", "doctor"],
              },
              {
                path: "/dashboard/overview/analytics/trends",
                label: "Tendencias del Análisis",
                icon: "layout-dashboard",
                private: true,
                roleAlias: ["administrador", "doctor"],
              },
            ],
          },
          {
            path: "/dashboard/overview/summary",
            label: "Settings",
            icon: "layout-dashboard",
            private: true,
            roleAlias: ["administrador", "doctor"],
          },
        ],
      },
      {
        path: "/dashboard/overview/personalization",
        label: "Personalization",
        icon: "layout-dashboard",
        private: true,
        roleAlias: ["administrador", "doctor"],
        children: [
          {
            path: "/dashboard/settings/preferences",
            label: "Preferencias",
            icon: "layout-dashboard",
            private: true,
            roleAlias: ["administrador"],
            children: [
              {
                path: "/dashboard/settings/preferences/notifications",
                label: "Notificaciones",
                icon: "layout-dashboard",
                private: true,
                roleAlias: ["administrador"],
              },
              {
                path: "/dashboard/settings/preferences/language",
                label: "Idioma",
                icon: "layout-dashboard",
                private: true,
                roleAlias: ["administrador"],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "/roles",
    label: "Roles",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor"],
    endpoint: "roles",
  },
  {
    path: "/permissions",
    label: "Permisos",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor"],
  },
  {
    path: "/accounts",
    label: "Cuentas",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor"],
  },
  {
    path: "/users",
    label: "Usuarios",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor"],
    endpoint: "users",
    children: [
      {
        path: "/users/admin",
        label: "Administrador",
        icon: "layout-dashboard",
        private: true,
        roleAlias: ["administrador", "jefe medico", "doctor"],
        endpoint: "admin",
      },
      {
        path: "/users/chiefMedical",
        label: "Jefe Medico",
        icon: "layout-dashboard",
        private: true,
        roleAlias: ["administrador", "jefe medico", "doctor"],
      },
      {
        path: "/users/doctor",
        label: "Médico",
        icon: "layout-dashboard",
        private: false,
        roleAlias: ["administrador", "doctor"],
      },
      {
        path: "/users/patients",
        label: "Paciente",
        icon: "layout-dashboard",
        private: false,
        roleAlias: ["administrador", "doctor", "paciente"],
      },
    ],
  },
  {
    path: "/services",
    label: "Servicios",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor"],
  },
  {
    path: "/specialites",
    label: "Especialidades",
    icon: "layout-dashboard",
    private: true,
    roleAlias: ["administrador", "doctor"],
  },
];

