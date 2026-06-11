import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import App from './App';

// Apply the saved theme immediately to prevent flashing/light theme fallbacks
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);