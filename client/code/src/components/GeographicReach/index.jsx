import React from 'react';
import { MapPin } from 'lucide-react';

const GeographicReach = () => (
  <div style={{ 
    backgroundColor: '#f8f9fa', 
    borderRadius: '10px',
    padding: '25px',
    borderLeft: '4px solid #2196F3'
  }}>
    <h3 style={{ margin: '0 0 15px', fontSize: '1.2rem', color: '#2c3e50' }}>Alcance Geográfico del Sistema</h3>
    
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: '1fr 1fr', 
      gap: '20px'
    }}>
      <div>
        <h4 style={{ 
          margin: '0 0 10px', 
          fontSize: '1rem',
          color: '#2c3e50',
          display: 'flex',
          alignItems: 'center'
        }}>
          <MapPin size={18} style={{ marginRight: '8px' }} />
          Clínica Gran Potosí
        </h4>
        <ul style={{ 
          margin: '0', 
          paddingLeft: '20px',
          color: '#34495e'
        }}>
          <li>Ubicación principal: Potosí</li>
          <li>Escalabilidad nacional: Posible con inversión adicional</li>
          <li>Jerarquía territorial: Provincias reales dentro de Potosí</li>
          <li>Registro por ubicación: Agrupado por provincia</li>
          <li>Landing page: Enfocada en pacientes de Potosí</li>
        </ul>
      </div>
      
      <div>
        <h4 style={{ 
          margin: '0 0 10px', 
          fontSize: '1rem',
          color: '#2c3e50'
        }}>Enfoque Regional</h4>
        <p style={{ margin: '0 0 15px', color: '#34495e' }}>
          El sistema está enfocado al Departamento de Potosí, Bolivia, como área piloto de implementación. 
          Para esta primera versión, se contemplan únicamente las provincias del departamento, asegurando 
          una regionalización funcional, efectiva y adaptada al contexto real de salud local.
        </p>
        <p style={{ margin: '0', color: '#34495e', fontStyle: 'italic' }}>
          "Construimos lo necesario hoy, y preparamos el terreno para mañana"
        </p>
      </div>
    </div>
  </div>
);

export default GeographicReach;