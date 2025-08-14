import React, { useState, useEffect, useRef, useCallback } from 'react';
import Content from '../../renders/renderContent';
import PlutoniumLoader from '../../../code/src/components/plutoniums/loaders/PlutoniumLoader';
import Navigation from '../../components/common/navigation';

const LayoutFederal = ({ routes, activePath, setActivePath }) => {
  const [collapsed, setCollapsed] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [layoutOpacity, setLayoutOpacity] = useState(0);

  const isExpanded = !collapsed || hovered;

  const handleComplete = useCallback(() => {
    setTimeout(() => {
      document.body.style.backgroundColor = '#160542ff';
      setLayoutOpacity(1);
      setShowLoader(false);
    }, 0);
  }, []);

  useEffect(() => {
    (document.body.style.backgroundColor = '#262626'),
      (document.body.style.transition = 'background-color 0.5s ease-in-out');

    return () => {
      document.body.style.backgroundColor = '';
      document.body.style.transition = '';
    };
  }, []);
  if (showLoader) {
    return (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1000,
        }}
      >
        <PlutoniumLoader
          type='linear'
          onComplete={handleComplete}
        />
      </div>
    );
  }
  return (
    <div
      style={{
        opacity: layoutOpacity,
        transition: 'opacity 0.5s ease-in-out',
        width: '100%',
        height: '100%',
      }}
    >
      <div style={{ display: 'flex' }}>
        <Navigation
          type='sidebar'
          routes={routes}
          activePath={activePath}
          setActivePath={setActivePath}
          collapsed={!isExpanded}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        />

        <div
          style={{
            width: '100%',
            transition: 'margin-left 0.3s, background-color 0.5s ease-in-out',
            minHeight: '100vh',
            backgroundColor: '#262626',
          }}
        >
          <Navigation
            type='navbar'
            routes={routes}
            activePath={activePath}
            setActivePath={setActivePath}
            collapsed={collapsed}
            toggleSidebar={() => setCollapsed(!collapsed)}
          />

          <Content
            routes={routes}
            activePath={activePath}
            layoutOpacity={layoutOpacity}
          />
        </div>
      </div>
    </div>
  );
};

export default LayoutFederal;
