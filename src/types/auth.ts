export type Role = 'admin' | 'user';

export interface AuthUser {
  username: string;
  name: string;
  role: Role;
}
