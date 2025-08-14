import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import FederalRouter from './core/router/FederalRouter';
import { AuthProvider } from './core/auth/AuthProvider';
import { StyleProvider } from './core/contexts/stylesContext';
import { ModalProvider } from './core/contexts/modalContext';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <StyleProvider>
          <ModalProvider>
            <FederalRouter />
          </ModalProvider>
        </StyleProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
