import type { Employee } from '../types/employee';

// The parts of a DummyJSON user that we use. The real object has many more fields.
export interface ApiUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image: string;
  address: {
    city: string;
  };
  company: {
    department: string;
    title: string;
  };
}

// The shape of the response from GET /users
export interface ApiUsersResponse {
  users: ApiUser[];
  total: number;
  skip: number;
  limit: number;
}

// Turns a DummyJSON user into our flat Employee type.
export function toEmployee(user: ApiUser): Employee {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    image: user.image,
    department: user.company.department,
    title: user.company.title,
    city: user.address.city,
  };
}
