const publicRoutes = [
  {
    path: '/',
    title: 'Inicio',
    view: 'pages/publicPages/components.njk',
    items: async () => {
      return [];
    }, // Asegúrate de agregar la lógica de obtención de datos si es necesario
  },
  {
    path: '/about',
    title: 'Sobre Nosotros',
    view: 'pages/publicPages/about.njk',
    items: async () => {
      return [];
    },
  },
  {
    path: '/contact',
    title: 'Contacto',
    view: 'pages/publicPages/contact.njk',
    items: async () => {
      return [];
    },
  },
  {
    path: '/doctors',
    title: 'Doctores',
    view: 'pages/publicPages/login.njk',
    items: async () => {
      return [];
    },
  },
];

// Función para registrar rutas públicas
const registerPublicRoutes = (app) => {
  publicRoutes.forEach((route) => {
    // Ruta principal
    if (route.path) {
      app.get(route.path, async (req, res) => {
        try {
          const items = await route.items(); // Llamar a la función de items si existe
          res.render(route.view, {
            title: route.title,
            items: items,
            publicRoutes, // Pasar las rutas públicas a la vista
            currentPath: route.path, // Establecer la ruta actual
          });
        } catch (error) {
          console.error(`Error al cargar los datos para ${route.path}:`, error);
          res.status(500).send('Error al cargar los datos');
        }
      });
    }

    // Manejo de subrutas (si existen)
    if (route.subRoutes) {
      route.subRoutes.forEach((subRoute) => {
        if (subRoute.path) {
          app.get(subRoute.path, async (req, res) => {
            try {
              const items = subRoute.items ? await subRoute.items() : []; // Si no hay items, pasar un array vacío
              res.render(route.view, {
                title: subRoute.title,
                items: items,
                publicRoutes,
                currentPath: subRoute.path, // Establecer el path actual de la subruta
              });
            } catch (error) {
              console.error(
                `Error al cargar los datos para ${subRoute.path}:`,
                error
              );
              res.status(500).send('Error al cargar los datos');
            }
          });
        }
      });
    }
  });
};

module.exports = registerPublicRoutes;
