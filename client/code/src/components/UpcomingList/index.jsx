import React from 'react';
import { Calendar } from 'lucide-react';

const UpcomingList = ({ data=[] }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
  }}>
    <h3 style={{ margin: '0 0 20px', fontSize: '1.1rem' }}>Próximas Citas</h3>
    <div>
      {data.map((appointment, index) => (
        <div key={index} style={{ 
          display: 'flex',
          alignItems: 'center',
          padding: '15px 0',
          borderBottom: index === data.length - 1 ? 'none' : '1px solid #f0f0f0'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            backgroundColor: '#f5f7fa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '15px',
            flexShrink: 0
          }}>
            <Calendar size={18} color="#666" />
          </div>
          <div style={{ flexGrow: 1 }}>
            <h4 style={{ margin: '0 0 5px', fontSize: '0.95rem' }}>{appointment.patient}</h4>
            <p style={{ margin: '0', color: '#666', fontSize: '0.85rem' }}>{appointment.specialty}</p>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <p style={{ margin: '0', fontWeight: '500' }}>{appointment.time}</p>
            <p style={{ margin: '0', color: '#666', fontSize: '0.85rem' }}>{appointment.date}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default UpcomingList;