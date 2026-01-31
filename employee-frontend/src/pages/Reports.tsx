import React, { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import { reportService } from '../services/reportService';
import { Employee } from '../types';

const Reports: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(new Date().setDate(1)).toISOString().split('T')[0]); // First day of month
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]); // Today

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await employeeService.getAll();
      setEmployees(data);
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAttendanceReport = async () => {
  if (!startDate || !endDate) {
    alert('Please select both start and end dates');
    return;
  }
  
  if (new Date(startDate) > new Date(endDate)) {
    alert('Start date cannot be after end date');
    return;
  }
  
  try {
    await reportService.generateAttendanceReportPDF(startDate, endDate);
  } catch (error) {
    console.error('Error generating attendance report:', error);
    alert('Failed to generate attendance report');
  }
};

  if (loading) {
    return (
      <div className="flex justify-center items-center" style={{ height: '16rem' }}>
        <div style={{ fontSize: '1.25rem', color: '#4b5563' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
        <p className="text-gray-600 mt-2">Generate PDF and Excel reports for your data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Employee Directory Reports */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📋 Employee Directory</h3>
          <p className="text-gray-600 mb-4">Complete list of all employees with details</p>
          <div className="space-y-2">
            <button
              onClick={() => reportService.generateEmployeeDirectoryPDF(employees)}
              className="w-full bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition font-semibold"
            >
              Download PDF
            </button>
            <button
              onClick={() => reportService.generateEmployeeDirectoryExcel(employees)}
              className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition font-semibold"
            >
              Download Excel
            </button>
          </div>
        </div>

        {/* Department Reports */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">🏢 Department Report</h3>
          <p className="text-gray-600 mb-4">Summary of employees by department</p>
          <div className="space-y-2">
            <button
              onClick={() => reportService.generateDepartmentReportPDF(employees)}
              className="w-full bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition font-semibold"
            >
              Download PDF
            </button>
            <button
              onClick={() => reportService.generateDepartmentExcel(employees)}
              className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition font-semibold"
            >
              Download Excel
            </button>
          </div>
        </div>

        {/* Salary Reports */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💰 Salary Report</h3>
          <p className="text-gray-600 mb-4">Employee salary information and totals</p>
          <div className="space-y-2">
            <button
              onClick={() => reportService.generateSalaryReportPDF(employees)}
              className="w-full bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition font-semibold"
            >
              Download PDF
            </button>
            <button
              onClick={() => reportService.generateSalaryExcel(employees)}
              className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition font-semibold"
            >
              Download Excel
            </button>
          </div>
        </div>

        {/* Attendance Reports */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📅 Attendance Report</h3>
          <p className="text-gray-600 mb-4">Employee attendance records for date range</p>
          
          <div className="mb-4 space-y-2">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Start Date:</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">End Date:</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>

          <button
            onClick={handleGenerateAttendanceReport}
            className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition font-semibold"
          >
            Download Attendance PDF
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Report Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-gray-600">Total Employees</p>
            <p className="text-2xl font-bold text-blue-600">{employees.length}</p>
          </div>
          <div>
            <p className="text-gray-600">Total Departments</p>
            <p className="text-2xl font-bold text-purple-600">
              {new Set(employees.map(e => e.departmentName)).size}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Total Salary Expense</p>
            <p className="text-2xl font-bold text-green-600">
              ${employees.reduce((sum, e) => sum + e.salary, 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;