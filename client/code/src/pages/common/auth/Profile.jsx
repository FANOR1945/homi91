import React from 'react';
import { useStyleContext } from '../../../core/contexts/stylesContext';

import Button from '../../../core/components/plutoniums/controls/Button';
export default function Profile() {
   const { styles } = useStyleContext();
  return (
    <div>
      <div style={styles}>
        <h2>Perfil</h2>
        <p>Bienvenido .</p>
        <Button   text="Fanor"/>
      </div>

    </div>
  );
}
