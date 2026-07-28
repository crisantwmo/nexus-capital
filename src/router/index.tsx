import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from '../pages/Dashboard';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { MainLayout } from '../layout/MainLayout';
import { ProtectedRoute } from '../components/ProtectedRoute';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Vista del Dashboard General: Entran los 3 roles */}
        <Route path="/" element={
          <ProtectedRoute allowedRoles={['admin', 'user', 'guest']}>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        } />

        {/* Ejemplo de Ruta Exclusiva de Admin  */}
        {/* 
        <Route path="/admin/panel" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <MainLayout>
              <AdminPanel />
            </MainLayout>
          </ProtectedRoute>
        } /> 
        */}
      </Routes>
    </BrowserRouter>
  );
};