// src/routers/FederalRouter.jsx
import React, { useEffect, useState } from 'react';
import { useRoutes, Navigate } from 'react-router-dom';
import useAgentRoutesHook from '../../hooks/useAgentRoutes';
import Layout from '../components/Layout';
import { convertMenuToRoutes } from '../../utils/convertMenuToRoutes';
import Dashboard from '../../pages/common/Dashboard';




export default function FederalRouter({}) {
     
   const { routes: menuItems, fromBackend, loading, error } = useAgentRoutesHook();
 


  const [childRoutes, setChildRoutes] = useState([]);
  const [initialized, setInitialized] = useState(false);


  useEffect(() => {
    if (!loading && menuItems.length > 0) {
      const routes = convertMenuToRoutes(menuItems);
      setChildRoutes(routes);
      setInitialized(true);
    }
  }, [loading, menuItems]);
 console.log('routes',menuItems)
  const routes = useRoutes([
    {
      path: '/',
      element: <Layout menuItems={menuItems} loading={loading} />,
      children: initialized
        ? [
            { index: true, element: <Dashboard title='Panel de control Federal'
            
            subtitle='Control central de subsistemas Web'
            
            /> },
            ...childRoutes,
          ]
        : []
    },
    {
      path: '*',
      element: <Navigate to="/" replace />,
    },
  ]);

  return routes;
}