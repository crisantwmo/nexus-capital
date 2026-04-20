import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AssetsProvider } from './context/AssetsContext' // Importamos el proveedor

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AssetsProvider>
      <App />
    </AssetsProvider>
  </React.StrictMode>,
)