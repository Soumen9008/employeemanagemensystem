import React, { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import { useAuth } from '../context/AuthContext';

interface Statistics {
  totalEmployees: number;
  activeEmployees: number;
  totalDepartments: number;
  employeesByDepartment: { department: string; count: number }[];
}

const Dashboard: React.FC = () => {
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const data = await employeeService.getStatistics();
      setStatistics(data);
    } catch (error) {
      console.error('Error loading statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {user?.username}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-500 text-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Total Employees</h3>
          <p className="text-4xl font-bold">{statistics?.totalEmployees || 0}</p>
        </div>

        <div className="bg-green-500 text-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Active Employees</h3>
          <p className="text-4xl font-bold">{statistics?.activeEmployees || 0}</p>
        </div>

        <div className="bg-purple-500 text-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Departments</h3>
          <p className="text-4xl font-bold">{statistics?.totalDepartments || 0}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Employees by Department</h2>
        <div className="space-y-4">
          {statistics?.employeesByDepartment.map((dept, index) => (
            <div key={index} className="flex items-center">
              <div className="w-40 font-semibold text-gray-700">{dept.department}</div>
              <div className="flex-1">
                <div className="bg-gray-200 rounded-full h-6">
                  <div
                    className="bg-blue-600 h-6 rounded-full flex items-center justify-end pr-2"
                    style={{
                      width: `${(dept.count / (statistics?.totalEmployees || 1)) * 100}%`
                    }}
                  >
                    <span className="text-white text-sm font-semibold">{dept.count}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;