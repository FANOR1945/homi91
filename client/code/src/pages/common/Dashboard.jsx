import React, { Fragment } from 'react';
import { useStyleContext } from '@core/contexts/stylesContext';
import Card from '@components/Card';
import BareChart from '@components/charts/BareChart';
import DemandChart from '@components/charts/DemandChart';
import WeeklyChart from '@components/charts/WeeklyChart';
import UpcomingList from '@components/UpcomingList';
import GeographicDistribution from '@components/GeographicDistribution';
import GeographicReach from '@components/GeographicReach';


// Datos (podrían moverse a un archivo aparte)
import {
  provincesData,
  specialtiesData,
  appointmentsData,
  upcomingAppointments
} from '../../mockup/dataClinic';
import Footer from '../../components/Footer';
import Header from '../../components/Header';

export default function Dashboard({title,subtitle}) {
  const { styles } = useStyleContext();
 

  return (
    <Fragment>
      
      <Header 
        title={title}
        subtitle={subtitle}
      />
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
            border:'1px dashed blue',
        gap: '20px',
        marginBottom: '30px'
      }}>
        
        {/* Columna izquierda (8/12) */}
        <div style={{ gridColumn: 'span 8' }}>
          
          {/* Tarjetas de estadísticas */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <Card 
              icon="users"
              title="Pacientes Registrados" 
              value="1,240" 
              change="+3%" 
              time="este mes" 
              color="#4CAF50" 
            />
            <Card 
              icon="stethoscope"
              title="Médicos Activos" 
              value="36" 
              time="en 5 provincias" 
              color="#2196F3" 
            />
            <Card 
              icon="calendar"
              title="Citas Hoy" 
              value="42" 
              change="+15%" 
              time="que ayer" 
              color="#9C27B0" 
            />
            <Card 
              icon="clipboard"
              title="Estudios Pendientes" 
              value="18" 
              change="-5%" 
              time="que la semana pasada" 
              color="#FF9800" 
            />
          </div>
          
          {/* Gráficos */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <BareChart 
              data={provincesData} 
              note="La provincia de Potosí tiene la mayor demanda de servicios médicos"
            />
            
            <DemandChart data={specialtiesData} />
          </div>
          
          <UpcomingList data={upcomingAppointments} />
        </div>
        
        {/* Columna derecha (4/12) */}
        <div style={{ gridColumn: 'span 4' }}>
          <GeographicDistribution data={provincesData} />
          
          <WeeklyChart 
            data={appointmentsData} 
            note="+12% de aumento en citas los jueves"
          />
        </div>
      </div>
      
      <GeographicReach />
      
      <Footer />
    </Fragment>
  );
}