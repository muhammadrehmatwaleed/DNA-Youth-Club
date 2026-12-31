import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './styles/global.css';
import './styles/animations.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { AuthProvider } from './context/AuthContext';
import { checkBackendHealth } from './utils/api';

// Check backend health on startup
checkBackendHealth().then((health) => {
    if (!health.success) {
        console.warn('⚠️ Backend connection issue detected');
        // You could show a warning to the user here
    }
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);

reportWebVitals();