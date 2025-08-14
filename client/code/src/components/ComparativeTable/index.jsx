import React from 'react';
import PropTypes from 'prop-types';

export default function ComparativeTable({ data, subsystems, style }) {
  if (!data || data.length === 0) return null;
  
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ ...style, width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Métrica</th>
            {subsystems.map(subsystem => (
              <th 
                key={subsystem} 
                style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid #ddd' }}
              >
                {subsystem.charAt(0).toUpperCase() + subsystem.slice(1)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px', fontWeight: '500' }}>{row.metric}</td>
              {subsystems.map(subsystem => (
                <td 
                  key={`${subsystem}-${index}`} 
                  style={{ padding: '12px', textAlign: 'center' }}
                >
                  {row[subsystem]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

ComparativeTable.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  subsystems: PropTypes.arrayOf(PropTypes.string).isRequired,
  style: PropTypes.object
};