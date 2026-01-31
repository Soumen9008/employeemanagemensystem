import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center" style={{ gap: '2rem' }}>
            <Link 
              to="/dashboard" 
              className="text-xl font-bold"
              style={{ color: 'white', textDecoration: 'none' }}
            >
              Employee MS
            </Link>
            <div className="flex" style={{ gap: '1rem' }}>
              <Link
                to="/dashboard"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
                style={{ color: 'white', textDecoration: 'none' }}
              >
                Dashboard
              </Link>
              <Link
                to="/employees"
                className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
                style={{ color: 'white', textDecoration: 'none' }}
              >
                Employees
              </Link>
              <Link
  to="/attendance"
  className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
  style={{ color: 'white', textDecoration: 'none' }}
>
  Attendance
</Link>
              <Link
  to="/reports"
  className="px-3 py-2 rounded-md hover:bg-blue-700 transition"
  style={{ color: 'white', textDecoration: 'none' }}
>
  Reports
</Link>
            </div>
          </div>

          <div className="flex items-center" style={{ gap: '1rem' }}>
            <span className="text-sm">{user?.username} ({user?.role})</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-md hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;