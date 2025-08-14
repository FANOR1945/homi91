import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUp } from 'lucide-react';

const BareChart = ({ data=[], note }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
  }}>
    <h3 style={{ margin: '0 0 20px', fontSize: '1.1rem' }}>Citas por Provincia</h3>
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="appointments" fill="#2196F3" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
    {note && (
      <div style={{ 
        backgroundColor: '#f5f7fa', 
        padding: '15px', 
        borderRadius: '8px',
        marginTop: '15px',
        display: 'flex',
        alignItems: 'center',
        color: '#4CAF50'
      }}>
        <ArrowUp size={16} style={{ marginRight: '5px' }} />
        <span>{note}</span>
      </div>
    )}
  </div>
);

export default BareChart;