import React from 'react';
import { MapPin } from 'lucide-react';

const GeographicDistribution = ({ data=[] }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
  }}>
    <h3 style={{ margin: '0 0 20px', fontSize: '1.1rem' }}>Distribución Geográfica</h3>
    <p style={{ margin: '0 0 20px', color: '#666' }}>Pacientes y médicos por provincia de Potosí</p>
    
    <div>
      {data.map((entry, index) => (
        <div key={index} style={{ 
          padding: '15px 0',
          borderBottom: index === data.length - 1 ? 'none' : '1px solid #f0f0f0'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginBottom: '10px'
          }}>
            <h4 style={{ margin: '0', fontSize: '0.95rem' }}>{entry.name}</h4>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <MapPin size={14} style={{ marginRight: '5px' }} />
              <span style={{ fontSize: '0.8rem' }}>Potosí</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            <div>
              <p style={{ 
                margin: '0', 
                color: '#999', 
                fontSize: '0.8rem',
                textTransform: 'uppercase'
              }}>Pacientes</p>
              <p style={{ margin: '5px 0 0', fontSize: '0.95rem' }}>{entry.patients}</p>
            </div>
            <div>
              <p style={{ 
                margin: '0', 
                color: '#999', 
                fontSize: '0.8rem',
                textTransform: 'uppercase'
              }}>Médicos</p>
              <p style={{ margin: '5px 0 0', fontSize: '0.95rem' }}>{entry.doctors}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default GeographicDistribution;