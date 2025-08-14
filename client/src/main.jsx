import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { StyleProvider } from './context/stylesContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StyleProvider>
      {' '}
      <App />
    </StyleProvider>
  </StrictMode>
);
