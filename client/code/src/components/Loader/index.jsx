import React, { useEffect, useState } from 'react';
import { LOADER_DURATION } from '../../config/loaderConfig';

export default function Loader({ onComplete }) {
  const [phase, setPhase] = useState('logo'); // 'logo' | 'main' | 'complete'
  const [logoOpacity, setLogoOpacity] = useState(0);
  const [mainOpacity, setMainOpacity] = useState(0);
  const [traineesProcessed, setTraineesProcessed] = useState(0);
  const [glitchEffect, setGlitchEffect] = useState(false);

  // Estado inicial basado en localStorage
  const initialState = () => {
    const savedState = localStorage.getItem('plutoniumLoaderState');
    const defaultState = {
      progress: 0,
      loadingText: "Preparando campo de entrenamiento...",
      step: 0,
      elapsedTime: 0,
      startTime: Date.now()
    };
    
    if (savedState) {
      const parsedState = JSON.parse(savedState);
      const now = Date.now();
      const timePassed = now - parsedState.startTime;
      
      if (timePassed >= LOADER_DURATION) {
        localStorage.removeItem('plutoniumLoaderState');
        return defaultState;
      }
      
      return {
        ...parsedState,
        elapsedTime: timePassed
      };
    }
    
    return defaultState;
  };

  const [state, setState] = useState(initialState);
  
  useEffect(() => {
    // Animación de entrada del logo
    setTimeout(() => setLogoOpacity(1), 100);
    
    // Programar desvanecimiento del logo después de 2 segundos
    const logoTimeout = setTimeout(() => {
      setLogoOpacity(0);
      
      // Después de la animación de salida, mostrar loader principal
      setTimeout(() => {
        setPhase('main');
        setTimeout(() => setMainOpacity(1), 100);
      }, 500);
    }, 2000);

    return () => clearTimeout(logoTimeout);
  }, []);

  useEffect(() => {
    if (phase === 'main') {
      const messages = [
        "Configurando bunkers de desarrollo...",
        "Forjando agentes fullstack...",
        "Entrenando en tácticas NodeJS...",
        "Armando componentes React...",
        "Desplegando estrategias de estado...",
        "Verificando lealtad al código...",
        "Preparando desafíos de algoritmos...",
        "Simulando escenarios de producción...",
        "Activando protocolos de resiliencia...",
        "Cifrando conocimientos esenciales...",
        "Optimizando rutas de aprendizaje...",
        "Construyendo lógica inquebrantable...",
        "Desplegando patrones de diseño...",
        "Sellando vulnerabilidades conceptuales...",
        "Revolucionando paradigmas con enfoque disruptivo..."
      ];
      
      let interval;

      if (state.progress < 100) {
        interval = setInterval(() => {
          setState(prev => {
            const now = Date.now();
            const elapsedTime = now - prev.startTime;
            const progress = Math.min(100, (elapsedTime / LOADER_DURATION) * 100);
            const step = Math.floor(progress / 10);
            let loadingText = prev.loadingText;
            
            if (step !== prev.step && step < messages.length) {
              loadingText = messages[step];
            }
            
            // Efecto de glitch en momentos clave
            if (progress > 48 && progress < 52) {
              setGlitchEffect(true);
              setTimeout(() => setGlitchEffect(false), 300);
            }
            
            if (progress > 30 && progress < 31) {
              setTraineesProcessed(prev => prev + 3);
            }
            
            if (progress > 50 && progress < 51) {
              setTraineesProcessed(prev => prev + 5);
              setTimeout(() => {
                setState(prev => ({
                  ...prev,
                  loadingText: "¡Alerta! Intento de infracción detectado. Activando protocolos GULAG..."
                }));
              }, 2000);
            }
            
            if (progress > 75 && progress < 76) {
              setTraineesProcessed(prev => prev + 7);
            }
            
            if (progress > 90 && progress < 91) {
              setTimeout(() => {
                setState(prev => ({
                  ...prev,
                  loadingText: "¡Fase final! Validando habilidades técnicas..."
                }));
              }, 3000);
            }
            
            if (progress >= 100) {
              clearInterval(interval);
              setMainOpacity(0);
              setTimeout(() => {
                localStorage.removeItem('plutoniumLoaderState');
                setPhase('complete');
                setTimeout(() => onComplete && onComplete(), 500);
              }, 500);
              
              return {
                ...prev,
                progress: 100,
                elapsedTime: LOADER_DURATION,
                loadingText: "¡Entrenamiento completado! Agentes listos para la misión.",
                step
              };
            }
            
            return {
              ...prev,
              progress,
              elapsedTime,
              loadingText,
              step
            };
          });
        }, 100);
      }

      return () => {
        if (interval) clearInterval(interval);
      };
    }
  }, [phase, state.progress]);

  if (phase === 'complete') return null;

  return (
    <div style={styles.wrapper}>
      {phase === 'logo' && (
        <div style={{
          ...styles.initialLogoContainer,
          opacity: logoOpacity,
          transition: 'opacity 0.5s ease-in-out',
          background: 'radial-gradient(circle, #0f0c29, #1a1a2e)'
        }}>
          <div style={styles.initialLogo}>
            <div style={{
              ...styles.logoBear,
              background: `linear-gradient(45deg, #4a00e0, #8e2de2)`,
              boxShadow: '0 0 20px #4a00e0'
            }}>
              <div style={styles.bearEyeLeft}></div>
              <div style={styles.bearEyeRight}></div>
            </div>
            <div style={{...styles.logoText, color: '#4a00e0', textShadow: '0 0 10px rgba(74, 0, 224, 0.7)'}}>
              OSITOS DE PLUTONIO
            </div>
            <div style={{...styles.subText, color: '#8e2de2'}}>
              Academia de Agentes Digitales
            </div>
          </div>
        </div>
      )}
      
      {phase === 'main' && (
        <div style={{
          opacity: mainOpacity,
          transition: 'opacity 0.5s ease-in-out',
          width: '100%',
          background: 'linear-gradient(to bottom, #000000, #1a1a2e)',
          position: 'relative',
          filter: glitchEffect ? 'url(#glitchFilter)' : 'none'
        }}>
          {/* Filtro de glitch para efectos especiales */}
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <filter id="glitchFilter" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.01 0.02" numOctaves="1" result="warp" />
              <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="5" in="SourceGraphic" in2="warp" />
            </filter>
          </svg>
          
          {/* Línea roja del GULAG con animación mejorada */}
          <div style={styles.gulagLine}></div>
          
          {/* Banner con efecto de flujo de plasma */}
          <div style={{...styles.banner, background: 'linear-gradient(90deg, #000000, #4a00e0, #8e2de2, #4a00e0, #000000)'}}>
            <div style={{...styles.bannerText, color: '#ffffff', textShadow: '0 0 5px #8e2de2'}}>
              CADA AGENTE SU CONTENEDOR - CADA CONTENEDOR SU REACTOR
            </div>
          </div>
          
          <div style={styles.content}>
            <div style={styles.symbolContainer}>
              {/* Oso con efecto de pulso */}
              <div style={{
                ...styles.bear,
                background: `radial-gradient(circle, #4a00e0, #8e2de2)`,
                boxShadow: '0 0 15px #4a00e0',
                animation: 'pulse 3s infinite'
              }}></div>
              
              {/* CPU con líneas internas */}
              <div style={{
                ...styles.cpu,
                border: '2px solid #4a00e0',
                boxShadow: '0 0 10px #8e2de2'
              }}>
                <div style={styles.cpuLine}></div>
                <div style={{...styles.cpuLine, top: '25%'}}></div>
                <div style={{...styles.cpuLine, top: '50%'}}></div>
                <div style={{...styles.cpuLine, top: '75%'}}></div>
              </div>
              
              {/* Escudo GULAG con efecto de destello */}
              <div style={{
                ...styles.gulagShield,
                border: '2px solid #ff003c',
                boxShadow: '0 0 10px #ff003c',
                background: 'rgba(255, 0, 60, 0.1)',
                animation: 'flash 3s infinite'
              }}></div>
            </div>
            
            <div style={{...styles.title, color: '#4a00e0', textShadow: '0 0 8px rgba(74, 0, 224, 0.7)'}}>
              CAMPO DE ENTRENAMIENTO NUCLEAR
            </div>
            <div style={{...styles.subtitle, color: '#8e2de2'}}>
              <div style={{...styles.infoTitle, color: '#4a00e0', marginBottom: '5px'}}>NÚCLEO DE FORMACIÓN</div>
              Reactor NodeJS - Uranio de Conocimiento - Plutonio React
            </div>
            
            <div style={styles.loadingArea}>
              <div style={styles.statusBar}>
                <div style={styles.progressBar}>
                  <div style={{ 
                    ...styles.progressFill, 
                    width: `${state.progress}%`,
                    background: `linear-gradient(90deg, #4a00e0, #8e2de2)`,
                    boxShadow: '0 0 5px #4a00e0'
                  }} />
                </div>
              </div>
              
              <div style={{...styles.statusText, color: '#8e2de2', minHeight: '60px'}}>
                {state.loadingText}
              </div>
              
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div style={{...styles.timeDisplay, color: '#4a00e0'}}>
                  T-00:{String(Math.floor(state.elapsedTime/1000)).padStart(2, '0')} hasta graduación
                </div>
                <div style={{color: '#ff003c', textShadow: '0 0 3px #ff003c', fontSize: '14px'}}>
                  Infracciones detectadas: {traineesProcessed}
                </div>
              </div>
            </div>
            
            <div style={{...styles.infoBox, border: '1px solid #4a00e0', background: 'rgba(26, 26, 46, 0.8)'}}>
              <div style={{...styles.infoTitle, color: '#4a00e0'}}>DOCTRINA DEL AGENTE DIGITAL</div>
              <div style={{...styles.infoText, color: '#8e2de2'}}>
                "La libertad bien razonada contempla algo poderoso" · {new Date().getFullYear()}
                <div style={{marginTop: '10px', color: '#ff003c', fontWeight: 'bold'}}>
                  ¡Cruza la línea roja y el campo de concentración te espera!
                </div>
              </div>
            </div>
          </div>
          
          {/* Partículas nucleares flotantes */}
          <div style={styles.particle}></div>
          <div style={{...styles.particle, top: '20%', left: '15%', animationDelay: '0.5s'}}></div>
          <div style={{...styles.particle, top: '70%', left: '80%', animationDelay: '1.5s'}}></div>
          <div style={{...styles.particle, top: '40%', left: '90%', animationDelay: '0.8s'}}></div>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    backgroundColor: '#0a0a1a',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: '"Orbitron", "Roboto", sans-serif',
    fontSize: '14px',
    color: '#e6f1ff',
    overflow: 'hidden',
    position: 'fixed',
    width: '100%',
    background: 'radial-gradient(circle at center, #0a0a1a 0%, #000000 70%)',
  },
  initialLogoContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    background: 'radial-gradient(circle, #1a0a2e, #0a0a1a)',
  },
  initialLogo: {
    textAlign: 'center',
    animation: 'pulse 2s infinite alternate',
  },
  logoBear: {
    width: '140px',
    height: '140px',
    margin: '0 auto 20px',
    background: 'radial-gradient(circle, #4a00e0, #8e2de2)',
    borderRadius: '50%',
    position: 'relative',
    boxShadow: '0 0 30px #4a00e0, 0 0 50px rgba(142, 45, 226, 0.5)',
    animation: 'glow 2s infinite alternate',
  },
  bearEyeLeft: {
    position: 'absolute',
    backgroundColor: '#16ef41ff',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    top: '40%',
    left: '30%',
    boxShadow: '0 0 15px #21e702ff',
    animation: 'pulse 1.5s infinite alternate',
  },
  bearEyeRight: {
    position: 'absolute',
    backgroundColor: '#21e702ff',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    top: '40%',
    right: '30%',
    boxShadow: '0 0 15px #21e702ff',
    animation: 'pulse 1.5s infinite alternate',
  },
  logoText: {
    fontSize: '32px',
    fontWeight: 'bold',
    letterSpacing: '3px',
    color: '#ffffff',
    marginBottom: '10px',
    textShadow: '0 0 15px #8e2de2, 0 0 25px rgba(142, 45, 226, 0.7)',
    animation: 'textGlow 2s infinite alternate',
  },
  subText: {
    fontSize: '18px',
    color: '#a78bfa',
    textShadow: '0 0 5px #4a00e0',
  },
  banner: {
    width: '100%',
    padding: '15px 0',
    textAlign: 'center',
    marginBottom: '30px',
    position: 'relative',
    overflow: 'hidden',
    backgroundSize: '200% 100%',
    animation: 'bannerFlow 5s linear infinite',
  },
  bannerText: {
    fontWeight: 'bold',
    fontSize: '16px',
    letterSpacing: '1px',
    color: '#ffffff',
    textShadow: '0 0 10px #8e2de2',
    padding: '0 20px',
  },
  content: {
    background: 'rgba(15, 10, 35, 0.7)',
    borderRadius: '15px',
    padding: '30px',
    maxWidth: '650px',
    width: '90%',
    textAlign: 'center',
    position: 'relative',
    zIndex: 2,
    margin: '0 auto',
    border: '1px solid #4a00e0',
    boxShadow: '0 0 30px rgba(74, 0, 224, 0.5), inset 0 0 20px rgba(142, 45, 226, 0.3)',
    backdropFilter: 'blur(5px)',
  },
  symbolContainer: {
    position: 'relative',
    width: '220px',
    height: '140px',
    margin: '0 auto 30px',
  },
  bear: {
    position: 'absolute',
    top: '40%',
    left: '30%',
    width: '70px',
    height: '50px',
    background: 'radial-gradient(circle, #4a00e0, #8e2de2)',
    borderRadius: '50% 50% 40% 40%',
    zIndex: 2,
    boxShadow: '0 0 20px #4a00e0',
  },
  cpu: {
    position: 'absolute',
    top: '30%',
    left: '50%',
    width: '80px',
    height: '70px',
    border: '2px solid #4a00e0',
    borderRadius: '8px',
    transform: 'translateX(-50%)',
    zIndex: 1,
    boxShadow: '0 0 15px #8e2de2, inset 0 0 10px #4a00e0',
    background: 'rgba(15, 10, 35, 0.5)',
  },
  cpuLine: {
    position: 'absolute',
    height: '2px',
    width: '100%',
    background: 'linear-gradient(90deg, transparent, #8e2de2, transparent)',
    top: '10%',
    left: 0
  },
  gulagShield: {
    position: 'absolute',
    top: '20%',
    left: '70%',
    width: '50px',
    height: '60px',
    border: '2px solid #ff003c',
    borderRadius: '50% 50% 40% 40%',
    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
    zIndex: 3,
    boxShadow: '0 0 15px #ff003c, inset 0 0 10px rgba(255, 0, 60, 0.3)',
  },
  title: {
    fontSize: '26px',
    fontWeight: 'bold',
    marginBottom: '8px',
    letterSpacing: '2px',
    color: '#8e2de2',
    textShadow: '0 0 10px #4a00e0',
  },
  subtitle: {
    fontSize: '16px',
    marginBottom: '25px',
    color: '#a78bfa',
    textShadow: '0 0 5px #4a00e0',
  },
  loadingArea: {
    width: '100%',
    marginBottom: '30px',
  },
  statusBar: {
    backgroundColor: 'rgba(10, 5, 25, 0.7)',
    border: '1px solid #4a00e0',
    borderRadius: '10px',
    height: '25px',
    padding: '3px',
    marginBottom: '15px',
    boxShadow: '0 0 10px rgba(74, 0, 224, 0.3), inset 0 0 10px rgba(142, 45, 226, 0.2)',
  },
  progressBar: {
    height: '100%',
    backgroundColor: 'rgba(15, 10, 35, 0.3)',
    borderRadius: '8px',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.5)',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #4a00e0, #8e2de2)',
    boxShadow: '0 0 10px #8e2de2, inset 0 0 5px rgba(255, 255, 255, 0.3)',
    transition: 'width 0.5s ease-in-out',
    position: 'relative',
    overflow: 'hidden',
    '&::after': {
      content: '""',
      position: 'absolute',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
      animation: 'progressShine 1.5s infinite',
    }
  },
  statusText: {
    textAlign: 'center',
    fontSize: '16px',
    marginTop: '15px',
    minHeight: '30px',
    fontWeight: '500',
    color: '#8e2de2',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textShadow: '0 0 5px rgba(74, 0, 224, 0.5)',
    animation: 'textPulse 3s infinite',
  },
  timeDisplay: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#a78bfa',
    textShadow: '0 0 3px #4a00e0',
  },
  infoBox: {
    background: 'rgba(20, 10, 40, 0.7)',
    border: '1px solid #4a00e0',
    borderRadius: '10px',
    padding: '15px',
    margin: '25px 0',
    textAlign: 'center',
    boxShadow: '0 0 20px rgba(74, 0, 224, 0.3), inset 0 0 10px rgba(142, 45, 226, 0.2)',
    backdropFilter: 'blur(2px)',
  },
  infoTitle: {
    fontWeight: 'bold',
    fontSize: '18px',
    marginBottom: '8px',
    color: '#8e2de2',
    textShadow: '0 0 8px rgba(74, 0, 224, 0.5)',
  },
  infoText: {
    fontSize: '14px',
    lineHeight: '1.5',
    color: '#a78bfa',
  },
  gulagLine: {
    position: 'absolute',
    top: '20%',
    left: 0,
    width: '100%',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #ff003c, transparent)',
    boxShadow: '0 0 10px #ff003c',
    zIndex: 10,
    animation: 'gulagScan 5s infinite linear',
  },
  particle: {
    position: 'absolute',
    width: '8px',
    height: '8px',
    background: 'radial-gradient(circle, #4a00e0, #8e2de2)',
    borderRadius: '50%',
    boxShadow: '0 0 10px #4a00e0',
    top: '30%',
    left: '10%',
    animation: 'float 4s infinite ease-in-out',
  }
};