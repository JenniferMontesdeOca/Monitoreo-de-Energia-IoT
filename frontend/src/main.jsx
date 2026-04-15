import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AuthProviderWithNavigate } from './auth/auth0-provider.jsx';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProviderWithNavigate>
      <App />
    </AuthProviderWithNavigate>
  </React.StrictMode>
);
