export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  department: string;
  semester: number;
  email: string;
  phone: string;
  photoUrl: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  attendancePercentage: number;
  gpa: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  department: string;
  facultyId: string;
}

export interface AttendanceRecord {
  subjectId: string;
  subjectName: string;
  totalClasses: number;
  attendedClasses: number;
  percentage: number;
}

export interface TodayClass {
  id: string;
  subjectName: string;
  time: string;
  room: string;
  faculty: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface Exam {
  id: string;
  subjectName: string;
  date: string;
  time: string;
  venue: string;
  type: 'internal' | 'external';
}

export interface Result {
  id: string;
  subjectName: string;
  subjectCode: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
  status: 'pass' | 'fail';
  semester: number;
}

export interface FeeItem {
  id: string;
  type: 'tuition' | 'bus' | 'hostel';
  label: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string;
}

export interface Assignment {
  id: string;
  subjectName: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  fileName?: string;
}

export interface TimetableSlot {
  id: string;
  day: string;
  time: string;
  subjectName: string;
  room: string;
  faculty: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'holiday' | 'exam' | 'placement' | 'workshop' | 'general';
  date: string;
  read: boolean;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  subjects: string[];
  designation: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  hodId: string;
  hodName: string;
  facultyCount: number;
  studentCount: number;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  type: 'holiday' | 'exam' | 'placement' | 'workshop' | 'general';
  date: string;
  scheduledFor?: string;
  status: 'draft' | 'published' | 'scheduled';
}

export interface Receipt {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  type: string;
  date: string;
  status: 'paid' | 'pending';
}
