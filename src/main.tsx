import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css';
import App from './App.tsx';
import { AuthProvider } from './context/AuthContext';
import { EmployeesProvider } from './context/EmployeesContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* BrowserRouter keeps the UI in sync with the URL in the address bar */}
    <BrowserRouter>
      {/* AuthProvider shares the logged-in user with every page */}
      <AuthProvider>
        {/* EmployeesProvider fetches the employees once and shares the list */}
        <EmployeesProvider>
          <App />
        </EmployeesProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
