import { createContext, useContext, useState, type ReactNode } from 'react';
import { MOCK_USERS } from '../data/mockUsers';
import type { AuthUser, Role } from '../types/auth';
import { AUTH_STORAGE_KEY } from '../utils/constants';

interface AuthContextValue {
  user: AuthUser | null;
  // Returns true if the login worked, false if the details are wrong
  login: (username: string, password: string, role: Role) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Reads the saved session, so a page refresh keeps the user logged in.
function readStoredUser(): AuthUser | null {
  const saved = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!saved) {
    return null;
  }
  try {
    return JSON.parse(saved) as AuthUser;
  } catch {
    // The saved value is broken (for example edited by hand), so start logged out
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Passing the function (not calling it) means localStorage is read only once, on the first render
  const [user, setUser] = useState<AuthUser | null>(readStoredUser);

  function login(username: string, password: string, role: Role): boolean {
    const account = MOCK_USERS.find(
      (mockUser) =>
        mockUser.username === username &&
        mockUser.password === password &&
        mockUser.role === role,
    );
    if (!account) {
      return false;
    }

    // Copy only the public fields, so the password is never saved in the session
    const loggedInUser: AuthUser = {
      username: account.username,
      name: account.name,
      role: account.role,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    return true;
  }

  function logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>;
}

// Our convention keeps the hook in the same file as its provider.
// The lint rule below only warns that Fast Refresh reloads this file fully when it changes.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
