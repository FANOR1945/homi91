import React from 'react';
import { Users, Stethoscope, Calendar, ClipboardList } from 'lucide-react';

const iconMap = {
  users: Users,
  stethoscope: Stethoscope,
  calendar: Calendar,
  clipboard: ClipboardList
};

const Card = ({ icon, title, value, change, time, color }) => {
  const IconComponent = iconMap[icon];
  
  return (
    <div style={{
      backgroundColor: '#fff',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          backgroundColor: `${color}20`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color
        }}>
          <IconComponent size={24} />
        </div>
        {change && (
          <div style={{ 
            backgroundColor: change.includes('+') ? '#4CAF5020' : '#F4433620',
            color: change.includes('+') ? '#4CAF50' : '#F44336',
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '0.8rem'
          }}>
            {change}
          </div>
        )}
      </div>
      <div>
        <h3 style={{ margin: '0 0 5px', fontSize: '1.5rem', fontWeight: '600' }}>{value}</h3>
        <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>{title}</p>
      </div>
      {time && (
        <p style={{ 
          margin: '10px 0 0', 
          color: '#999', 
          fontSize: '0.8rem',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '0.7rem', marginRight: '5px' }}>●</span> {time}
        </p>
      )}
    </div>
  );
};

export default Card;