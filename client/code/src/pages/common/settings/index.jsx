import React from 'react';
import Table from './Table';

const mockData = [
  {
    nombre: 'Fanor',
    edad: 28,
    email: 'fanor@example.com',
    roles: ['admin', 'user'],
    direccion: {
      calle: 'Calle Falsa 123',
      ciudad: 'Ciudad',
      pais: 'País',
    },
    actividades: [
      { id: 1, actividad: 'Programar' },
      { id: 2, actividad: 'Leer' },
    ],
    estado: 'Activo',
  },
  {
    nombre: 'Ana',
    edad: 32,
    email: 'ana@example.com',
    roles: [],
    direccion: {},
    actividades: [],
    estado: 'Inactivo',
  },
];

export default function Settings() {
  return (
    <div>
      <h1>Tabla con subtablas en modal</h1>
      <Table
        items={mockData}
        allowedKeys={['nombre', 'edad', 'email', 'roles', 'direccion', 'actividades', 'estado']}
        isSelecting={true}
      />
    </div>
  );
}
