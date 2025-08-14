// subsystems/LayoutSchema/tools/PanelSchemaDesigner/index.jsx
import React from 'react';
import { useStyleContext } from '../../../../core/contexts/stylesContext';

export default function PanelSchemaDesigner() {
  const { styles, updateStyles } = useStyleContext();

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateStyles({ ...styles, [name]: value });
  };

  return (
    <div style={{ width: '300px', background: '#f0f0f0', padding: '1rem' }}>
      <h3>🎨 Estilos</h3>
      <label>🎨 Fondo</label>
      <input type="color" name="background" value={styles.background} onChange={handleChange} />
      <label>🖋 Color texto</label>
      <input type="color" name="color" value={styles.color} onChange={handleChange} />
      <label>📏 Padding</label>
      <input type="text" name="padding" value={styles.padding} onChange={handleChange} />
      <label>🌀 Border Radius</label>
      <input type="text" name="borderRadius" value={styles.borderRadius} onChange={handleChange} />
      <label>🌫 Sombra</label>
      <input type="text" name="boxShadow" value={styles.boxShadow} onChange={handleChange} />
    </div>
  );
}