import React, { useEffect, useState } from 'react';
import { LOADER_DURATION } from '../../config/loaderConfig';

// Componente PaymentReactor integrado
export const PaymentReactor = ({ onReactorComplete }) => {
  const [dialogState, setDialogState] = useState('main'); // 'main', 'cancel', 'payment'
  const [attemptCount, setAttemptCount] = useState(0);
  const [reactorStatus, setReactorStatus] = useState('normal');
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Manejar intentos de cancelación
  useEffect(() => {
    if (attemptCount >= 2) {
      setDialogState('payment');
      setReactorStatus('critical');
    } else if (attemptCount > 0) {
      setReactorStatus('warning');
    }
  }, [attemptCount]);

  const handlePaymentSelection = (method) => {
    setSelectedPayment(method);
    
    // Simular proceso de pago
    setTimeout(() => {
      setDialogState('main');
      setAttemptCount(0);
      setReactorStatus('normal');
      alert(`¡Pago con ${method} exitoso! ¡Reactivando reactor nuclear!`);
      onReactorComplete();
    }, 2000);
  };

  const renderReactor = () => {
    return (
      <div style={{
        position: 'relative',
        width: '200px',
        height: '300px',
        margin: '20px auto',
        background: 'linear-gradient(to bottom, #1a1a2e, #0a0a1a)',
        borderRadius: '10px',
        border: reactorStatus === 'critical' ? '3px solid #ff003c' : 
               reactorStatus === 'warning' ? '3px solid #ff8c00' : '3px solid #4a00e0',
        boxShadow: reactorStatus === 'critical' ? '0 0 20px #ff003c' : 
                  reactorStatus === 'warning' ? '0 0 20px #ff8c00' : '0 0 20px #4a00e0',
        overflow: 'hidden'
      }}>
        {/* Núcleo del reactor */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100px',
          height: '100px',
          background: reactorStatus === 'critical' ? 
            'radial-gradient(circle, #ff003c, #8b0000)' : 
            reactorStatus === 'warning' ? 
            'radial-gradient(circle, #ff8c00, #8b4500)' : 
            'radial-gradient(circle, #4a00e0, #1a0a2e)',
          borderRadius: '50%',
          animation: 'pulse 2s infinite'
        }}></div>
        
        {/* Barras de control */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '10px',
          height: '250px',
          background: '#333',
          borderRadius: '5px'
        }}>
          <div style={{
            position: 'absolute',
            bottom: '0',
            width: '100%',
            height: `${100 - (attemptCount * 33)}%`,
            background: reactorStatus === 'critical' ? '#ff003c' : 
                      reactorStatus === 'warning' ? '#ff8c00' : '#4a00e0',
            transition: 'height 0.5s'
          }}></div>
        </div>
        
        {/* Indicador de estado */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '0',
          width: '100%',
          textAlign: 'center',
          color: reactorStatus === 'critical' ? '#ff003c' : 
                reactorStatus === 'warning' ? '#ff8c00' : '#8e2de2',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          fontSize: '12px'
        }}>
          {reactorStatus === 'critical' ? '¡CRÍTICO!' : 
           reactorStatus === 'warning' ? 'ADVERTENCIA' : 'ESTABLE'}
        </div>
      </div>
    );
  };

  // Componente de diálogo principal
  const MainDialog = () => (
    <div style={{ textAlign: 'center', margin: '20px 0' }}>
      <div style={{ 
        backgroundColor: '#4a00e0',
        padding: '10px',
        borderRadius: '5px',
        marginBottom: '15px'
      }}>
        <h3 style={{ color: '#fff', margin: 0 }}>
          ¡ESTO NO ES CASA DE BENEFICENCIA!
        </h3>
      </div>
      
      <p style={{ color: '#8e2de2' }}>
        ¿DESEA CONTINUAR CON EL PROCESO DE FISIÓN NUCLEAR?
      </p>
      
      {renderReactor()}
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
        <button
          style={{
            padding: '10px 30px',
            background: 'linear-gradient(90deg, #00c853, #00e676)',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 0 10px rgba(0, 200, 83, 0.5)'
          }}
          onClick={() => setAttemptCount(0)}
        >
          SÍ
        </button>
        <button
          style={{
            padding: '10px 30px',
            background: 'linear-gradient(90deg, #ff003c, #ff8c00)',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 0 10px rgba(255, 0, 60, 0.5)'
          }}
          onClick={() => setAttemptCount(prev => prev + 1)}
        >
          NO
        </button>
        <button
          style={{
            padding: '10px 30px',
            background: 'linear-gradient(90deg, #9e9e9e, #bdbdbd)',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 0 10px rgba(158, 158, 158, 0.5)'
          }}
          onClick={() => setDialogState('cancel')}
        >
          CANCELAR
        </button>
      </div>
      
      {attemptCount > 0 && (
        <p style={{ color: '#ff003c', marginTop: '10px', fontWeight: 'bold' }}>
          ¡ADVERTENCIA! {2 - attemptCount} INTENTO(S) RESTANTE(S)
        </p>
      )}
    </div>
  );

  // Componente de diálogo de cancelación
  const CancelDialog = () => (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(10, 5, 25, 0.9)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'linear-gradient(145deg, #1a0a2e, #0a0a1a)',
        padding: '30px',
        borderRadius: '15px',
        border: '2px solid #9e9e9e',
        boxShadow: '0 0 30px rgba(158, 158, 158, 0.5)',
        maxWidth: '500px',
        width: '90%',
        textAlign: 'center'
      }}>
        <div style={{ 
          backgroundColor: '#9e9e9e',
          padding: '10px',
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          <h3 style={{ color: '#fff', margin: 0 }}>
            ¡OSITO PLUTONIO ACTIVADO! 🐻☢️
          </h3>
        </div>
        
        <p style={{ color: '#8e2de2', marginBottom: '20px' }}>
          ¿Estás seguro de que quieres cancelar el proceso nuclear?
        </p>
        
        <div style={{ 
          backgroundColor: 'rgba(158, 158, 158, 0.1)',
          padding: '15px',
          borderRadius: '8px',
          border: '1px solid #9e9e9e',
          marginBottom: '30px'
        }}>
          <p style={{ color: '#bdbdbd', margin: 0, fontStyle: 'italic' }}>
            "La fisión nuclear no se detiene por caprichos humanos"
          </p>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
          <button
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(90deg, #ff003c, #ff8c00)',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
            onClick={() => setDialogState('main')}
          >
            VOLVER
          </button>
          <button
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(90deg, #9e9e9e, #bdbdbd)',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
            onClick={() => {
              alert('¡Proceso nuclear cancelado! ¡Hasta la próxima!');
              setDialogState('main');
            }}
          >
            CONFIRMAR CANCELACIÓN
          </button>
        </div>
      </div>
    </div>
  );

  // Componente de diálogo de pago
  const PaymentDialog = () => (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(10, 5, 25, 0.9)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'linear-gradient(145deg, #1a0a2e, #0a0a1a)',
        padding: '30px',
        borderRadius: '15px',
        border: '2px solid #ff003c',
        boxShadow: '0 0 30px rgba(255, 0, 60, 0.5)',
        maxWidth: '500px',
        width: '90%',
        textAlign: 'center'
      }}>
        <div style={{ 
          backgroundColor: '#ff003c',
          padding: '10px',
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          <h3 style={{ color: '#fff', margin: 0 }}>
            ¡LO QUE TU NEGLIGENCIA PROVOCO! 🔥
          </h3>
        </div>
        
        <div style={{ 
          backgroundColor: 'rgba(255, 0, 60, 0.1)',
          padding: '15px',
          borderRadius: '8px',
          border: '1px solid #ff003c',
          marginBottom: '20px'
        }}>
          <p style={{ color: '#ff8c00', margin: 0, fontWeight: 'bold' }}>
            ¡Reactor nuclear bloqueado! Debes pagar para continuar
          </p>
        </div>
        
        <p style={{ color: '#8e2de2', marginBottom: '30px' }}>
          Selecciona un método de pago para reactivar el reactor:
        </p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '15px',
          marginBottom: '30px'
        }}>
          {['Pago en efectivo', 'Bitcoin', 'QR', 'Cuenta bancaria'].map((method) => (
            <button
              key={method}
              style={{
                padding: '15px',
                background: selectedPayment === method ? 
                  'linear-gradient(90deg, #4a00e0, #8e2de2)' : 
                  'rgba(26, 26, 46, 0.7)',
                color: 'white',
                border: '1px solid #4a00e0',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onClick={() => handlePaymentSelection(method)}
            >
              {method}
            </button>
          ))}
        </div>
        
        <div style={{ 
          backgroundColor: 'rgba(255, 0, 60, 0.1)',
          padding: '15px',
          borderRadius: '8px',
          border: '1px solid #ff003c'
        }}>
          <p style={{ color: '#ff003c', margin: 0 }}>
            Nota: ¡No hay opción de cancelar! El reactor se apagará permanentemente si no realiza el pago.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {dialogState === 'main' && <MainDialog />}
      {dialogState === 'cancel' && <CancelDialog />}
      {dialogState === 'payment' && <PaymentDialog />}
    </div>
  );
};
