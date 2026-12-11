import type { AuthUser } from '../types/auth';

// A fake account: the user's public info plus a password.
// Frontend-only for learning. Real apps check passwords on the server.
interface MockUser extends AuthUser {
  password: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    username: 'admin',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
  },
  { username: 'user', password: 'user123', name: 'Demo User', role: 'user' },
];
