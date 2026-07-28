// src/components/ProtectedRoute.tsx
import { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Aprovechamos para meter el hook dinámico

interface Props {
  children: ReactNode;
  allowedRoles: ('admin' | 'user' | 'guest')[];
}

// ASEGÚRATE DE QUE DIGA 'export const' Y NO 'export default'
export const ProtectedRoute = ({ children, allowedRoles }: Props) => {
  const { user } = useAuth();

  // Si no hay usuario cargado en el contexto global, va directo al Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si el rol del usuario no está dentro de los permitidos para esta ventana
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};