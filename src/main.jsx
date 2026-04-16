import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

window.storage = {
  _data: JSON.parse(localStorage.getItem("portal_store") || "{}"),
  get: async (key) => {
    const val = window.storage._data[key];
    return val ? { value: val } : null;
  },
  set: async (key, value) => {
    window.storage._data[key] = value;
    localStorage.setItem("portal_store", JSON.stringify(window.storage._data));
    return { key, value };
  },
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
