import api from './api';

export interface AttendanceRecord {
  employeeId: number;
  date: string;
  status: string;
}

export const attendanceService = {
  saveAttendance: async (attendanceList: AttendanceRecord[]): Promise<void> => {
    await api.post('/attendance', attendanceList);
  },

  getAttendance: async (date: string): Promise<any[]> => {
    const response = await api.get(`/attendance?date=${date}`);
    return response.data;
  },

  getAttendanceReport: async (startDate: string, endDate: string): Promise<any[]> => {
    const response = await api.get(`/attendance/report?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }
};