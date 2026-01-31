export interface User {
  username: string;
  email: string;
  role: string;
  token: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  departmentId: number;
  departmentName?: string;
  position: string;
  dateOfJoining: string;
  salary: number;
  status: string;
  address?: string;
  dateOfBirth?: string;
}

export interface CreateEmployee {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  departmentId: number;
  position: string;
  dateOfJoining: string;
  salary: number;
  address?: string;
  dateOfBirth?: string;
}

export interface Department {
  departmentId: number;
  departmentName: string;
  description?: string;
  managerId?: number;
  isActive: boolean;
}