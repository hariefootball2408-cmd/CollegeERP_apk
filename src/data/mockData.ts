import type {
  Student,
  Subject,
  AttendanceRecord,
  TodayClass,
  Exam,
  Result,
  FeeItem,
  Assignment,
  TimetableSlot,
  Notification,
  Faculty,
  Department,
  Notice,
  Receipt,
} from '@/types';

export const students: Student[] = [
  {
    id: 's1',
    name: 'Arjun Sharma',
    rollNumber: 'CS21-001',
    department: 'Computer Science',
    semester: 5,
    email: 'student@college.com',
    phone: '+91 98765 43210',
    photoUrl: '',
    parentName: 'Rajesh Sharma',
    parentPhone: '+91 98765 11111',
    parentEmail: 'rajesh.sharma@example.com',
    attendancePercentage: 89,
    gpa: 8.7,
  },
  {
    id: 's2',
    name: 'Priya Patel',
    rollNumber: 'CS21-002',
    department: 'Computer Science',
    semester: 5,
    email: 'priya@college.com',
    phone: '+91 98765 43211',
    photoUrl: '',
    parentName: 'Suresh Patel',
    parentPhone: '+91 98765 22222',
    parentEmail: 'suresh.patel@example.com',
    attendancePercentage: 94,
    gpa: 9.1,
  },
  {
    id: 's3',
    name: 'Mohammed Khan',
    rollNumber: 'EC21-014',
    department: 'Electronics',
    semester: 5,
    email: 'mohammed@college.com',
    phone: '+91 98765 43212',
    photoUrl: '',
    parentName: 'Imran Khan',
    parentPhone: '+91 98765 33333',
    parentEmail: 'imran.khan@example.com',
    attendancePercentage: 76,
    gpa: 7.8,
  },
  {
    id: 's4',
    name: 'Sneha Reddy',
    rollNumber: 'ME21-008',
    department: 'Mechanical',
    semester: 5,
    email: 'sneha@college.com',
    phone: '+91 98765 43213',
    photoUrl: '',
    parentName: 'Krishna Reddy',
    parentPhone: '+91 98765 44444',
    parentEmail: 'krishna.reddy@example.com',
    attendancePercentage: 82,
    gpa: 8.2,
  },
  {
    id: 's5',
    name: 'Vikram Singh',
    rollNumber: 'CS21-003',
    department: 'Computer Science',
    semester: 5,
    email: 'vikram@college.com',
    phone: '+91 98765 43214',
    photoUrl: '',
    parentName: 'Harpreet Singh',
    parentPhone: '+91 98765 55555',
    parentEmail: 'harpreet.singh@example.com',
    attendancePercentage: 91,
    gpa: 8.9,
  },
  {
    id: 's6',
    name: 'Ananya Iyer',
    rollNumber: 'IT21-011',
    department: 'Information Tech',
    semester: 5,
    email: 'ananya@college.com',
    phone: '+91 98765 43215',
    photoUrl: '',
    parentName: 'Sridhar Iyer',
    parentPhone: '+91 98765 66666',
    parentEmail: 'sridhar.iyer@example.com',
    attendancePercentage: 88,
    gpa: 8.5,
  },
];

export const subjects: Subject[] = [
  { id: 'sub1', name: 'Programming', code: 'CS501', department: 'Computer Science', facultyId: 'f1' },
  { id: 'sub2', name: 'Database', code: 'CS502', department: 'Computer Science', facultyId: 'f2' },
  { id: 'sub3', name: 'Operating Systems', code: 'CS503', department: 'Computer Science', facultyId: 'f3' },
  { id: 'sub4', name: 'Computer Networks', code: 'CS504', department: 'Computer Science', facultyId: 'f4' },
];

export const attendanceRecords: AttendanceRecord[] = [
  { subjectId: 'sub1', subjectName: 'Programming', totalClasses: 40, attendedClasses: 38, percentage: 95 },
  { subjectId: 'sub2', subjectName: 'Database', totalClasses: 38, attendedClasses: 33, percentage: 88 },
  { subjectId: 'sub3', subjectName: 'Operating Systems', totalClasses: 35, attendedClasses: 32, percentage: 91 },
  { subjectId: 'sub4', subjectName: 'Computer Networks', totalClasses: 32, attendedClasses: 27, percentage: 84 },
];

export const todayClasses: TodayClass[] = [
  { id: 'c1', subjectName: 'Programming', time: '09:00 - 10:00', room: 'CS-201', faculty: 'Dr. Anita Verma', status: 'completed' },
  { id: 'c2', subjectName: 'Database', time: '10:15 - 11:15', room: 'CS-202', faculty: 'Prof. Rajesh Kumar', status: 'completed' },
  { id: 'c3', subjectName: 'Operating Systems', time: '12:00 - 13:00', room: 'CS-203', faculty: 'Dr. Sunil Gupta', status: 'ongoing' },
  { id: 'c4', subjectName: 'Computer Networks', time: '14:00 - 15:00', room: 'CS-204', faculty: 'Dr. Meera Nair', status: 'upcoming' },
];

export const upcomingExams: Exam[] = [
  { id: 'e1', subjectName: 'Database', date: '2026-07-22', time: '10:00 AM', venue: 'Hall A', type: 'internal' },
  { id: 'e2', subjectName: 'Operating Systems', date: '2026-07-25', time: '10:00 AM', venue: 'Hall B', type: 'internal' },
  { id: 'e3', subjectName: 'Computer Networks', date: '2026-08-02', time: '02:00 PM', venue: 'Hall A', type: 'external' },
];

export const results: Result[] = [
  { id: 'r1', subjectName: 'Programming', subjectCode: 'CS501', internalMarks: 45, externalMarks: 48, totalMarks: 93, grade: 'A', status: 'pass', semester: 5 },
  { id: 'r2', subjectName: 'Database', subjectCode: 'CS502', internalMarks: 42, externalMarks: 44, totalMarks: 86, grade: 'A', status: 'pass', semester: 5 },
  { id: 'r3', subjectName: 'Operating Systems', subjectCode: 'CS503', internalMarks: 38, externalMarks: 41, totalMarks: 79, grade: 'B+', status: 'pass', semester: 5 },
  { id: 'r4', subjectName: 'Computer Networks', subjectCode: 'CS504', internalMarks: 35, externalMarks: 39, totalMarks: 74, grade: 'B', status: 'pass', semester: 5 },
  { id: 'r5', subjectName: 'Software Engineering', subjectCode: 'CS505', internalMarks: 40, externalMarks: 46, totalMarks: 86, grade: 'A', status: 'pass', semester: 5 },
];

export const feeItems: FeeItem[] = [
  { id: 'f1', type: 'tuition', label: 'Tuition Fee', totalAmount: 45000, paidAmount: 45000, dueDate: '2026-07-15' },
  { id: 'f2', type: 'bus', label: 'Bus Fee', totalAmount: 12000, paidAmount: 6000, dueDate: '2026-07-20' },
  { id: 'f3', type: 'hostel', label: 'Hostel Fee', totalAmount: 35000, paidAmount: 0, dueDate: '2026-08-01' },
];

export const assignments: Assignment[] = [
  { id: 'a1', subjectName: 'Programming', title: 'Linked List Implementation', description: 'Implement singly and doubly linked lists with all operations.', dueDate: '2026-07-20', status: 'pending' },
  { id: 'a2', subjectName: 'Database', title: 'ER Diagram Project', description: 'Design an ER diagram for a university management system.', dueDate: '2026-07-18', status: 'submitted', fileName: 'er_diagram.pdf' },
  { id: 'a3', subjectName: 'Operating Systems', title: 'Process Scheduling Report', description: 'Compare FCFS, SJF, and Round Robin scheduling algorithms.', dueDate: '2026-07-24', status: 'pending' },
  { id: 'a4', subjectName: 'Computer Networks', title: 'TCP/IP Analysis', description: 'Analyze a Wireshark capture and document the protocols observed.', dueDate: '2026-07-12', status: 'overdue' },
  { id: 'a5', subjectName: 'Software Engineering', title: 'Use Case Document', description: 'Create a use case document for an ATM system.', dueDate: '2026-07-10', status: 'graded', fileName: 'usecase.pdf' },
];

export const timetable: TimetableSlot[] = [
  { id: 't1', day: 'Monday', time: '09:00 - 10:00', subjectName: 'Programming', room: 'CS-201', faculty: 'Dr. Anita Verma' },
  { id: 't2', day: 'Monday', time: '10:15 - 11:15', subjectName: 'Database', room: 'CS-202', faculty: 'Prof. Rajesh Kumar' },
  { id: 't3', day: 'Monday', time: '12:00 - 13:00', subjectName: 'Operating Systems', room: 'CS-203', faculty: 'Dr. Sunil Gupta' },
  { id: 't4', day: 'Monday', time: '14:00 - 15:00', subjectName: 'Computer Networks', room: 'CS-204', faculty: 'Dr. Meera Nair' },
  { id: 't5', day: 'Tuesday', time: '09:00 - 10:00', subjectName: 'Database', room: 'CS-202', faculty: 'Prof. Rajesh Kumar' },
  { id: 't6', day: 'Tuesday', time: '10:15 - 11:15', subjectName: 'Programming', room: 'CS-201', faculty: 'Dr. Anita Verma' },
  { id: 't7', day: 'Tuesday', time: '12:00 - 13:00', subjectName: 'Software Engineering', room: 'CS-205', faculty: 'Dr. Priya Menon' },
  { id: 't8', day: 'Wednesday', time: '09:00 - 10:00', subjectName: 'Operating Systems', room: 'CS-203', faculty: 'Dr. Sunil Gupta' },
  { id: 't9', day: 'Wednesday', time: '10:15 - 11:15', subjectName: 'Computer Networks', room: 'CS-204', faculty: 'Dr. Meera Nair' },
  { id: 't10', day: 'Wednesday', time: '12:00 - 13:00', subjectName: 'Programming Lab', room: 'Lab-1', faculty: 'Dr. Anita Verma' },
  { id: 't11', day: 'Thursday', time: '09:00 - 10:00', subjectName: 'Computer Networks', room: 'CS-204', faculty: 'Dr. Meera Nair' },
  { id: 't12', day: 'Thursday', time: '10:15 - 11:15', subjectName: 'Database', room: 'CS-202', faculty: 'Prof. Rajesh Kumar' },
  { id: 't13', day: 'Thursday', time: '12:00 - 13:00', subjectName: 'Database Lab', room: 'Lab-2', faculty: 'Prof. Rajesh Kumar' },
  { id: 't14', day: 'Friday', time: '09:00 - 10:00', subjectName: 'Software Engineering', room: 'CS-205', faculty: 'Dr. Priya Menon' },
  { id: 't15', day: 'Friday', time: '10:15 - 11:15', subjectName: 'Operating Systems', room: 'CS-203', faculty: 'Dr. Sunil Gupta' },
  { id: 't16', day: 'Friday', time: '12:00 - 13:00', subjectName: 'Programming', room: 'CS-201', faculty: 'Dr. Anita Verma' },
];

export const notifications: Notification[] = [
  { id: 'n1', title: 'Holiday Notice', message: 'College will remain closed on July 21 for regional festival.', type: 'holiday', date: '2026-07-16', read: false },
  { id: 'n2', title: 'Exam Schedule Released', message: 'Internal exams begin July 22. Check the exam portal for details.', type: 'exam', date: '2026-07-15', read: false },
  { id: 'n3', title: 'Placement Drive', message: 'TechCorp is conducting a campus placement drive on July 28.', type: 'placement', date: '2026-07-14', read: true },
  { id: 'n4', title: 'AI Workshop', message: 'Hands-on workshop on Machine Learning on July 30, 2 PM, Auditorium.', type: 'workshop', date: '2026-07-13', read: true },
];

export const faculty: Faculty[] = [
  { id: 'f1', name: 'Dr. Anita Verma', email: 'anita.verma@college.com', phone: '+91 98000 11111', department: 'Computer Science', subjects: ['Programming', 'Programming Lab'], designation: 'Professor' },
  { id: 'f2', name: 'Prof. Rajesh Kumar', email: 'rajesh.kumar@college.com', phone: '+91 98000 22222', department: 'Computer Science', subjects: ['Database', 'Database Lab'], designation: 'Associate Professor' },
  { id: 'f3', name: 'Dr. Sunil Gupta', email: 'sunil.gupta@college.com', phone: '+91 98000 33333', department: 'Computer Science', subjects: ['Operating Systems'], designation: 'Professor' },
  { id: 'f4', name: 'Dr. Meera Nair', email: 'meera.nair@college.com', phone: '+91 98000 44444', department: 'Computer Science', subjects: ['Computer Networks'], designation: 'Associate Professor' },
  { id: 'f5', name: 'Dr. Priya Menon', email: 'priya.menon@college.com', phone: '+91 98000 55555', department: 'Computer Science', subjects: ['Software Engineering'], designation: 'Assistant Professor' },
  { id: 'f6', name: 'Prof. Karan Mehta', email: 'karan.mehta@college.com', phone: '+91 98000 66666', department: 'Electronics', subjects: ['Digital Electronics'], designation: 'Professor' },
  { id: 'f7', name: 'Dr. Farah Sheikh', email: 'farah.sheikh@college.com', phone: '+91 98000 77777', department: 'Mechanical', subjects: ['Thermodynamics'], designation: 'Professor' },
];

export const departments: Department[] = [
  { id: 'd1', name: 'Computer Science', code: 'CS', hodId: 'f1', hodName: 'Dr. Anita Verma', facultyCount: 5, studentCount: 120 },
  { id: 'd2', name: 'Electronics', code: 'EC', hodId: 'f6', hodName: 'Prof. Karan Mehta', facultyCount: 4, studentCount: 80 },
  { id: 'd3', name: 'Mechanical', code: 'ME', hodId: 'f7', hodName: 'Dr. Farah Sheikh', facultyCount: 6, studentCount: 95 },
  { id: 'd4', name: 'Information Tech', code: 'IT', hodId: 'f2', hodName: 'Prof. Rajesh Kumar', facultyCount: 3, studentCount: 60 },
];

export const notices: Notice[] = [
  { id: 'no1', title: 'Holiday Notice', content: 'College will remain closed on July 21 for regional festival.', type: 'holiday', date: '2026-07-16', status: 'published' },
  { id: 'no2', title: 'Internal Exam Schedule', content: 'Internal exams begin July 22. Check the exam portal for details.', type: 'exam', date: '2026-07-15', status: 'published' },
  { id: 'no3', title: 'TechCorp Placement Drive', content: 'TechCorp is conducting a campus placement drive on July 28.', type: 'placement', date: '2026-07-14', status: 'published' },
  { id: 'no4', title: 'ML Workshop', content: 'Hands-on workshop on Machine Learning on July 30, 2 PM, Auditorium.', type: 'workshop', date: '2026-07-13', status: 'published' },
  { id: 'no5', title: 'Library Maintenance', content: 'Library will be closed for maintenance on July 19.', type: 'general', date: '2026-07-18', status: 'scheduled', scheduledFor: '2026-07-18' },
];

export const receipts: Receipt[] = [
  { id: 'rc1', studentId: 's1', studentName: 'Arjun Sharma', amount: 45000, type: 'Tuition Fee', date: '2026-07-10', status: 'paid' },
  { id: 'rc2', studentId: 's1', studentName: 'Arjun Sharma', amount: 6000, type: 'Bus Fee', date: '2026-07-08', status: 'paid' },
  { id: 'rc3', studentId: 's2', studentName: 'Priya Patel', amount: 45000, type: 'Tuition Fee', date: '2026-07-09', status: 'paid' },
  { id: 'rc4', studentId: 's3', studentName: 'Mohammed Khan', amount: 35000, type: 'Hostel Fee', date: '2026-07-12', status: 'pending' },
  { id: 'rc5', studentId: 's4', studentName: 'Sneha Reddy', amount: 12000, type: 'Bus Fee', date: '2026-07-11', status: 'pending' },
];

export const adminStats = {
  totalStudents: 355,
  totalFaculty: 18,
  totalDepartments: 4,
  pendingFees: 185000,
  attendancePercentage: 87,
  upcomingEvents: 3,
};
