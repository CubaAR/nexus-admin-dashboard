import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppRouter } from './app/AppRouter';
import { PreferencesProvider } from './features/settings/PreferencesProvider';
import { AuthProvider } from './features/auth/AuthProvider';
import { RoleProvider } from './shared/auth/RoleProvider';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <PreferencesProvider>
        <RoleProvider>
          <AppRouter />
        </RoleProvider>
      </PreferencesProvider>
    </AuthProvider>
  </React.StrictMode>,
);
