import React from 'react';

export const createIcon = (iconContent, size = 24, color = '#000', style = {}) => {
  return (
    <span 
      style={{
        display: 'inline-block',
        fontSize: size,
        color,
        ...style
      }}
    >
      {iconContent}
    </span>
  );
};