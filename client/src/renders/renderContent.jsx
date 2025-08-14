import GenericView from '../pages/generic/GenericView';
import { NotFound } from '../pages/NotFount';
import { viewsMap } from '../utils/array/viewMap';
import findRoute from '../utils/route/find';

const Content = ({ activePath, routes, layoutOpacity }) => {
  console.log('routes', routes);
  if (!activePath) return <p>Selecciona una ruta del menú.</p>;
  const route = findRoute(routes, activePath);
  if (!route) return <NotFound />;

  const ViewComponent = viewsMap[route.view];
  if (!ViewComponent)
    return (
      <GenericView
        title={route.title}
        path={route.path}
        layoutOpacity={layoutOpacity}
      />
    );

  return <ViewComponent />;
};
export default Content;
