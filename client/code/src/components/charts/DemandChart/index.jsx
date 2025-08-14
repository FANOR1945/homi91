import React from 'react';
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#4CAF50', '#2196F3', '#9C27B0', '#FF9800', '#E91E63'];

const DemandChart = ({ data=[] }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
  }}>
    <h3 style={{ margin: '0 0 20px', fontSize: '1.1rem' }}>Especialidades Más Solicitadas</h3>
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          dataKey="appointments"
          nameKey="name"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
        >
         {data.map((entry, index) => (
  <Cell key={`${entry.name}-${index}`} fill={COLORS[index % COLORS.length]} />

))}

        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default DemandChart;