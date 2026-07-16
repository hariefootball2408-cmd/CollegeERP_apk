import type { Result } from '@/types';
import { results } from '@/data/mockData';

// TODO: Replace with Firebase/Supabase query (collection('results'))
export async function getResultsByStudent(_studentId: string): Promise<Result[]> {
  // TODO: Call backend API with studentId filter
  await new Promise((r) => setTimeout(r, 300));
  return [...results];
}

// TODO: Replace with backend calculateCGPA
export function calculateCGPA(studentResults: Result[]): number {
  // TODO: Call backend API
  const gradePoints: Record<string, number> = {
    'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C+': 6, 'C': 5, 'D': 4, 'F': 0,
  };
  const total = studentResults.reduce((sum, r) => sum + (gradePoints[r.grade] ?? 0), 0);
  return studentResults.length === 0 ? 0 : Math.round((total / studentResults.length) * 100) / 100;
}
