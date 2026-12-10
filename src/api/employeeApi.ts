import type { Employee } from '../types/employee';
import { API_USERS_LIMIT } from '../utils/constants';
import axiosClient from './axiosClient';
import { toEmployee, type ApiUsersResponse } from './mappers';

// Fetches users from DummyJSON (up to API_USERS_LIMIT) and returns them as Employees.
export async function fetchEmployees(): Promise<Employee[]> {
  const response = await axiosClient.get<ApiUsersResponse>('/users', {
    params: { limit: API_USERS_LIMIT },
  });
  return response.data.users.map(toEmployee);
}
