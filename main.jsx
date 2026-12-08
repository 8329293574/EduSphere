import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { CampusProvider } from './context/CampusContext.jsx';
import './styles/variables.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/auth.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CampusProvider>
          <App />
        </CampusProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
