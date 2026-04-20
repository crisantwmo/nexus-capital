// src/router/index.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from '../pages/Dashboard'; //
import { Login } from '../pages/Login.tsx';
import { MainLayout } from '../layouts/MainLayout';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Rutas que usan el Layout principal */}
        <Route path="/" element={
          <MainLayout>
            <Dashboard />
          </MainLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
};