import api from './api';
import { Employee, CreateEmployee } from '../types';

export const employeeService = {
  getAll: async (): Promise<Employee[]> => {
    const response = await api.get('/employees');
    return response.data;
  },

  getById: async (id: number): Promise<Employee> => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },

  create: async (employee: CreateEmployee): Promise<Employee> => {
    const response = await api.post('/employees', employee);
    return response.data;
  },

  update: async (id: number, employee: CreateEmployee): Promise<void> => {
    await api.put(`/employees/${id}`, employee);
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/employees/${id}`);
  },

  getStatistics: async (): Promise<any> => {
    const response = await api.get('/employees/statistics');
    return response.data;
  }
};