import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { PantryProvider } from './context/PantryContext';
import { CartProvider } from './context/CartContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PantryProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </PantryProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
