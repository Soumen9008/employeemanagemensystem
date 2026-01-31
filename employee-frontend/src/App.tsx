import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import Reports from './pages/Reports';
import Register from './pages/Register';
import Attendance from './pages/Attendance';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/employees"
            element={
              <PrivateRoute>
                <Layout>
                  <EmployeeList />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
  path="/attendance"
  element={
    <PrivateRoute>
      <Layout>
        <Attendance />
      </Layout>
    </PrivateRoute>
  }
/>
          <Route
  path="/reports"
  element={
    <PrivateRoute>
      <Layout>
        <Reports />
      </Layout>
    </PrivateRoute>
  }
/>
          <Route
            path="/employees/new"
            element={
              <PrivateRoute>
                <Layout>
                  <EmployeeForm />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/employees/edit/:id"
            element={
              <PrivateRoute>
                <Layout>
                  <EmployeeForm />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;