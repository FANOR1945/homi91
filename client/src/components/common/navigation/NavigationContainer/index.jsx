// NavigationContainer.jsx
import React from 'react';

const NavigationContainer = ({ children, level, type }) => {
  const containerStyle =
    type === 'sidebar'
      ? { paddingLeft: 5 * level, marginBottom: 2 }
      : {
          position: 'relative',
          marginLeft: level === 0 ? 5 : 0,
          paddingLeft: level === 0 ? 0 : 15,
          display: 'inline-block',
          verticalAlign: 'top',
        };

  return <div style={containerStyle}>{children}</div>;
};

export default NavigationContainer;
