import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Consumos from './pages/Consumos.jsx';
import Reportes from './pages/Reportes.jsx';
import Usuarios from './pages/admin/Usuarios.jsx';
import Hospitales from './pages/admin/Hospitales.jsx';
import Gases from './pages/admin/Gases.jsx';
import Auditoria from './pages/admin/Auditoria.jsx';
import ProtectedRoute from './components/shared/ProtectedRoute.jsx';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          
          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/consumos" 
            element={
              <ProtectedRoute>
                <Consumos />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/reportes" 
            element={
              <ProtectedRoute>
                <Reportes />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/usuarios" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Usuarios />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin/hospitales" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Hospitales />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin/gases" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Gases />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin/auditoria" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Auditoria />
              </ProtectedRoute>
            } 
          />
          
          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
