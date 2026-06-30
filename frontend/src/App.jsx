import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ResumeBuilder from './pages/ResumeBuilder';
import PublicResume from './pages/PublicResume';

// Protected Route Wrapper Component
const PrivateRoute = ({ children }) => {
  const { token, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return token ? children : <Navigate to="/login" replace />;
};

// Route wrapper that handles Navbar conditionally (skip navbar on public resume view)
const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Resume View (No Navbar) */}
          <Route path="/resume/:id" element={<PublicResume />} />

          {/* Standard Routes (With Navbar) */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
          <Route path="/register" element={<MainLayout><Register /></MainLayout>} />
          
          <Route path="/dashboard" element={
            <PrivateRoute>
              <MainLayout><Dashboard /></MainLayout>
            </PrivateRoute>
          } />
          
          <Route path="/builder" element={
            <PrivateRoute>
              <MainLayout><ResumeBuilder /></MainLayout>
            </PrivateRoute>
          } />
          
          <Route path="/builder/:id" element={
            <PrivateRoute>
              <MainLayout><ResumeBuilder /></MainLayout>
            </PrivateRoute>
          } />

          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
