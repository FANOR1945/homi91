import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

const WeeklyAppointmentsChart = ({ data=[], note }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
  }}>
    <h3 style={{ margin: '0 0 20px', fontSize: '1.1rem' }}>Evolución Semanal de Citas</h3>
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="appointments" stroke="#9C27B0" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
    {note && (
      <div style={{ 
        backgroundColor: '#f5f7fa', 
        padding: '15px', 
        borderRadius: '8px',
        marginTop: '15px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <Activity size={16} style={{ color: '#4CAF50', marginRight: '10px' }} />
        <div>
          <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>
            <span style={{ fontWeight: '500' }}>+12%</span> de aumento en citas los jueves
          </p>
        </div>
      </div>
    )}
  </div>
);

export default WeeklyAppointmentsChart;