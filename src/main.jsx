import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles load first so each component's own CSS can override the shared primitives.
import './styles/variables.css';
import './styles/index.css';
import './styles/components.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
