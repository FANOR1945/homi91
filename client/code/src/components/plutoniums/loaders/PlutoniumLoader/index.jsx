// PlutoniumLoader.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { CircularLoader } from '../CircularLoader';
import { LinearLoader } from '../LinearLoader';

const PlutoniumLoader = ({
  type = 'circular',
  onComplete,
  fullScreen = true,
  style,
  loadingText = 'Cargando...',     // texto mientras carga
  doneContent = '¡Listo!',          // texto o componente cuando termina
}) => {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 10000; // 10 segundos

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const percent = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.floor(percent));

      if (percent >= 100) {
        clearInterval(interval);
        setFinished(true);
        onComplete();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  const loaderContent = useMemo(() => {
    if (finished) {
      return <div style={{ color: '#4caf50', fontWeight: 'bold' }}>{doneContent}</div>;
    }

    switch (type) {
      case 'circular':
        return <CircularLoader progress={progress} />;
      case 'linear':
        return <LinearLoader progress={progress} />;
      default:
        return null;
    }
  }, [type, progress, finished, doneContent]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        backgroundColor: '#0a0a1a',
        height: fullScreen ? '100vh' : 'auto',
        padding: type === 'linear' ? 20 : 0,
        ...style,
      }}
    >
      {!finished && <div style={{ color: '#fff', marginBottom: 10 }}>{loadingText}</div>}
      {loaderContent}
    </div>
  );
};

export default PlutoniumLoader;
