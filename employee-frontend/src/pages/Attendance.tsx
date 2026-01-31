import React, { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import { attendanceService } from '../services/attendanceService';
import { Employee } from '../types';

const Attendance: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<{ [key: number]: string }>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    if (employees.length > 0) {
      loadAttendanceForDate(selectedDate);
    }
  }, [selectedDate, employees.length]);

  const loadEmployees = async () => {
    try {
      const data = await employeeService.getAll();
      setEmployees(data.filter(e => e.status === 'Active'));
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAttendanceForDate = async (date: string) => {
    try {
      const records = await attendanceService.getAttendance(date);
      
      const attendanceMap: { [key: number]: string } = {};
      
      employees.forEach(emp => {
        attendanceMap[emp.employeeId] = 'Present';
      });

      records.forEach((record: any) => {
        attendanceMap[record.employeeId] = record.status;
      });

      setAttendance(attendanceMap);
    } catch (error) {
      console.error('Error loading attendance:', error);
      const defaultAttendance: { [key: number]: string } = {};
      employees.forEach(emp => {
        defaultAttendance[emp.employeeId] = 'Present';
      });
      setAttendance(defaultAttendance);
    }
  };

  const handleAttendanceChange = (employeeId: number, status: string) => {
    setAttendance(prev => ({
      ...prev,
      [employeeId]: status
    }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    
    try {
      const attendanceList = employees.map(emp => ({
        employeeId: emp.employeeId,
        date: selectedDate,
        status: attendance[emp.employeeId] || 'Present'
      }));

      await attendanceService.saveAttendance(attendanceList);
      alert(`✅ Attendance saved successfully for ${selectedDate}!`);
    } catch (error: any) {
      console.error('Error saving attendance:', error);
      alert('❌ Failed to save attendance. Please try again.');
    } finally {
      setSaving(false);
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
        <h1 className="text-3xl font-bold text-gray-800">Attendance Tracking</h1>
        <p className="text-gray-600 mt-2">Mark daily attendance for employees</p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <label className="font-semibold text-gray-700">Select Date:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
            max={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {employees.map((employee) => (
                <tr key={employee.employeeId}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {employee.firstName} {employee.lastName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{employee.departmentName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{employee.position}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={attendance[employee.employeeId] || 'Present'}
                      onChange={(e) => handleAttendanceChange(employee.employeeId, e.target.value)}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Leave">Leave</option>
                      <option value="HalfDay">Half Day</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition font-semibold"
            style={{ opacity: saving ? 0.5 : 1 }}
          >
            {saving ? 'Saving...' : 'Save Attendance'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Attendance Summary for {selectedDate}</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-gray-600">Total Employees</p>
            <p className="text-2xl font-bold text-blue-600">{employees.length}</p>
          </div>
          <div>
            <p className="text-gray-600">Present</p>
            <p className="text-2xl font-bold text-green-600">
              {Object.values(attendance).filter(s => s === 'Present').length}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Absent</p>
            <p className="text-2xl font-bold text-red-600">
              {Object.values(attendance).filter(s => s === 'Absent').length}
            </p>
          </div>
          <div>
            <p className="text-gray-600">On Leave</p>
            <p className="text-2xl font-bold text-yellow-600">
              {Object.values(attendance).filter(s => s === 'Leave').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;