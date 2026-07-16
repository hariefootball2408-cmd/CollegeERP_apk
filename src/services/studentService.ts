import type { Student } from '@/types';
import { students } from '@/data/mockData';

// TODO: Replace with Firebase/Supabase query (collection('students'))
export async function getAllStudents(): Promise<Student[]> {
  // TODO: Call backend API
  await new Promise((r) => setTimeout(r, 300));
  return [...students];
}

// TODO: Replace with backend addStudent
export async function addStudent(student: Omit<Student, 'id'>): Promise<Student> {
  // TODO: Call backend API
  const newStudent = { ...student, id: `s${Date.now()}` };
  students.push(newStudent);
  return newStudent;
}

// TODO: Replace with backend updateStudent
export async function updateStudent(id: string, data: Partial<Student>): Promise<void> {
  // TODO: Call backend API
  const idx = students.findIndex((s) => s.id === id);
  if (idx >= 0) students[idx] = { ...students[idx], ...data };
}

// TODO: Replace with backend deleteStudent
export async function deleteStudent(id: string): Promise<void> {
  // TODO: Call backend API
  const idx = students.findIndex((s) => s.id === id);
  if (idx >= 0) students.splice(idx, 1);
}

// TODO: Replace with backend getStudentById
export async function getStudentById(id: string): Promise<Student | undefined> {
  // TODO: Call backend API
  return students.find((s) => s.id === id);
}
