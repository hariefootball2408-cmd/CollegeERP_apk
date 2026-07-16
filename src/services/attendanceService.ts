import type { AttendanceRecord } from '@/types';
import { attendanceRecords } from '@/data/mockData';

// TODO: Replace with Firebase/Supabase query (collection('attendance'))
export async function getAttendanceByStudent(_studentId: string): Promise<AttendanceRecord[]> {
  // TODO: Call backend API with studentId filter
  await new Promise((r) => setTimeout(r, 300));
  return [...attendanceRecords];
}

// TODO: Replace with backend markAttendance
export async function markAttendance(
  studentId: string,
  subjectId: string,
  present: boolean
): Promise<void> {
  // TODO: Call backend API
  void studentId; void subjectId; void present;
  console.log('markAttendance', { studentId, subjectId, present });
}

// TODO: Replace with backend generateAttendanceReport
export async function generateAttendanceReport(
  _department: string
): Promise<{ subjectName: string; percentage: number }[]> {
  // TODO: Call backend API
  await new Promise((r) => setTimeout(r, 300));
  return attendanceRecords.map((a) => ({ subjectName: a.subjectName, percentage: a.percentage }));
}
