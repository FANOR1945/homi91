import React, { useState } from 'react';
import useButtonStyles from './styles';
// import useButtonStyles from '../hooks/useButtonStyles'; // ajusta la ruta según tu estructura

 const Button = ({ text, onClick, customStyles = {} }) => {
  const [isHovered, setIsHovered] = useState(false);
  const style = useButtonStyles(customStyles, isHovered);

  return (
    <button
      style={style}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {text}
    </button>
  );
};
export default Button