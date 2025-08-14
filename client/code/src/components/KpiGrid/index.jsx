import React from 'react';
import PropTypes from 'prop-types';

export default function KpiGrid({ kpis }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
      {kpis.map(kpi => (
        <div key={kpi.id} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{kpi.value}</div>
          <div style={{ margin: '5px 0' }}>{kpi.label}</div>
          <div style={{ 
            color: kpi.trend >= 0 ? '#2E7D32' : '#D32F2F',
            fontWeight: '500'
          }}>
            {kpi.trend >= 0 ? '↑' : '↓'} {Math.abs(kpi.trend)}%
          </div>
        </div>
      ))}
    </div>
  );
}

KpiGrid.propTypes = {
  kpis: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      trend: PropTypes.number.isRequired
    })
  ).isRequired
};