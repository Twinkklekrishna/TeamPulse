import axios from 'axios';
import { Employee } from '../types';

const API_URL = 'http://localhost:5000/api/employees';

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await axios.get(API_URL);
  // The backend now returns 'lastUpdated' derived from 'updatedAt', so direct mapping works.
  return response.data;
};

export const getEmployeeById = async (id: string): Promise<Employee | undefined> => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching employee with id ${id}:`, error);
    return undefined;
  }
};

export const addEmployee = async (employeeData: Omit<Employee, 'id' | 'lastUpdated'>): Promise<Employee> => {
  const response = await axios.post(API_URL, employeeData);
  return response.data;
};

export const updateEmployee = async (id: string, updates: Partial<Omit<Employee, 'id' | 'lastUpdated'>>): Promise<Employee> => {
  const response = await axios.put(`${API_URL}/${id}`, updates);
  return response.data;
};

export const deleteEmployee = async (id: string): Promise<{ success: boolean }> => {
  await axios.delete(`${API_URL}/${id}`);
  return { success: true };
};
