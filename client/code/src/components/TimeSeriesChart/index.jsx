// src/components/TimeSeriesChart/index.jsx
import React from 'react';
import PropTypes from 'prop-types';

export default function TimeSeriesChart({ data, title, color = '#8884d8' }) {
  // Encuentra los valores máximos y mínimos para escalar el gráfico
  const maxValue = Math.max(...data.map(item => item.value));
  const minValue = Math.min(...data.map(item => item.value));
  const range = maxValue - minValue;
  
  // Altura y ancho fijos para el gráfico
  const width = 500;
  const height = 300;
  const padding = 50;

  // Calcula la posición de cada punto
  const points = data.map((item, index) => {
    const x = padding + (index * (width - 2 * padding)) / (data.length - 1);
    const y = height - padding - ((item.value - minValue) / range) * (height - 2 * padding);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div style={{ width, height, position: 'relative' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '10px' }}>{title}</h3>
      
      {/* Eje Y */}
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Línea de fondo */}
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
        />
        
        {/* Puntos de datos */}
        {data.map((item, index) => {
          const [x, y] = points.split(' ')[index].split(',').map(Number);
          return (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r="4"
                fill={color}
              />
              <text
                x={x}
                y={y - 10}
                textAnchor="middle"
                fontSize="10"
                fill="#666"
              >
                {item.value}
              </text>
            </g>
          );
        })}
        
        {/* Eje X */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#ccc"
          strokeWidth="1"
        />
        
        {/* Eje Y */}
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="#ccc"
          strokeWidth="1"
        />
        
        {/* Etiquetas eje X */}
        {data.map((item, index) => {
          const x = padding + (index * (width - 2 * padding)) / (data.length - 1);
          return (
            <text
              key={index}
              x={x}
              y={height - padding + 20}
              textAnchor="middle"
              fontSize="10"
              fill="#666"
            >
              {item.date}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

TimeSeriesChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired
    })
  ).isRequired,
  title: PropTypes.string.isRequired,
  color: PropTypes.string
};