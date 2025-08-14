// subsystems/LayoutSchema/index.jsx
import React, { useState } from 'react';
import PanelSchemaDesigner from './tools/PanelSchemaDesigner';
import PanelSchemaDirectories from './tools/PanelSchemaDirectories';
import { useStyleContext } from '../../core/contexts/stylesContext';


export default function LayoutSchema() {
  const { styles } = useStyleContext();
  const [tabs, setTabs] = useState([{ name: 'Dashboard.jsx', Component: 'Dashboard' }]);
  const [activeTab, setActiveTab] = useState('Dashboard.jsx');

  const handleFileSelect = (fileName) => {
    if (!tabs.find(tab => tab.name === fileName)) {
      setTabs(prev => [...prev, { name: fileName, Component: fileName.replace('.jsx', '') }]);
    }
    setActiveTab(fileName);
  };

  const handleCloseTab = (fileName) => {
    const newTabs = tabs.filter(tab => tab.name !== fileName);
    setTabs(newTabs);

    if (activeTab === fileName && newTabs.length > 0) {
      setActiveTab(newTabs[newTabs.length - 1].name);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      {/* Panel Estilos */}
      <PanelSchemaDesigner />
      
      {/* Panel Central con Pestañas */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#fff' }}>
        <div style={{ display: 'flex', background: '#ddd', padding: '0.5rem' }}>
          {tabs.map(tab => (
            <div
              key={tab.name}
              style={{
                marginRight: '10px',
                padding: '0.3rem 0.7rem',
                background: activeTab === tab.name ? '#fff' : '#ccc',
                border: '1px solid #aaa',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
              onClick={() => setActiveTab(tab.name)}
            >
              {tab.name.replace('.jsx', '')}
              <button 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  handleCloseTab(tab.name); 
                }} 
                style={{ marginLeft: '5px' }}
              >
                ❌
              </button>
            </div>
          ))}
        </div>

        <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          {tabs.find(tab => tab.name === activeTab) && (
            <div style={styles}>
              <h2>Preview: {activeTab.replace('.jsx', '')}</h2>
              <p>Componente cargado dinámicamente</p>
            </div>
          )}
        </div>
      </div>

      {/* File Explorer */}
      <PanelSchemaDirectories onFileSelect={handleFileSelect} />
    </div>
  );
}