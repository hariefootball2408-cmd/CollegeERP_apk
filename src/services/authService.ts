import type { User, UserRole } from '@/types';
import { students } from '@/data/mockData';

// TODO: Replace with Firebase/Supabase auth (signInWithEmailAndPassword, session management)
export async function login(email: string, password: string): Promise<User> {
  // TODO: Call backend auth API
  await new Promise((r) => setTimeout(r, 500));

  if (email === 'student@college.com' && password === '123456') {
    return { id: 's1', email, role: 'student', name: 'Arjun Sharma' };
  }
  if (email === 'admin@college.com' && password === 'admin123') {
    return { id: 'a1', email, role: 'admin', name: 'Admin' };
  }
  throw new Error('Invalid credentials');
}

// TODO: Replace with Firebase/Supabase signOut
export async function logout(): Promise<void> {
  // TODO: Call backend signOut API
}

// TODO: Replace with Firebase/Supabase session restore
export function getStoredUser(): User | null {
  const raw = localStorage.getItem('erp_user');
  return raw ? (JSON.parse(raw) as User) : null;
}

export function storeUser(user: User): void {
  localStorage.setItem('erp_user', JSON.stringify(user));
}

export function clearStoredUser(): void {
  localStorage.removeItem('erp_user');
}

// TODO: Replace with backend student profile fetch
export async function getStudentProfile(_role: UserRole, userId: string) {
  // TODO: Call backend student API
  return students.find((s) => s.id === userId) ?? students[0];
}
