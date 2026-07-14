import { Routes, Route } from 'react-router-dom';
import PublicLayout from './PublicLayout';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import ProtectedRoute from './admin/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route 
        path="/admin/dashboard/*" 
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}
