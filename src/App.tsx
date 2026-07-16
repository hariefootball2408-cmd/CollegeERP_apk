import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { LoginPage } from '@/pages/LoginPage';
import { StudentLayout } from '@/layouts/StudentLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { StudentDashboard } from '@/pages/student/StudentDashboard';
import { StudentAttendance } from '@/pages/student/StudentAttendance';
import { StudentResults } from '@/pages/student/StudentResults';
import { StudentFees } from '@/pages/student/StudentFees';
import { StudentAssignments } from '@/pages/student/StudentAssignments';
import { StudentTimetable } from '@/pages/student/StudentTimetable';
import { StudentNotifications } from '@/pages/student/StudentNotifications';
import { StudentProfile } from '@/pages/student/StudentProfile';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { AdminStudents } from '@/pages/admin/AdminStudents';
import { AdminAttendance } from '@/pages/admin/AdminAttendance';
import { AdminFaculty } from '@/pages/admin/AdminFaculty';
import { AdminDepartments } from '@/pages/admin/AdminDepartments';
import { AdminFees } from '@/pages/admin/AdminFees';
import { AdminNotices } from '@/pages/admin/AdminNotices';
import { AdminReports } from '@/pages/admin/AdminReports';
import { AdminSettings } from '@/pages/admin/AdminSettings';
import { Toaster } from '@/components/ui/sonner';
import type { ReactNode } from 'react';

function ProtectedRoute({ role, children }: { role: 'student' | 'admin'; children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/" replace />;
  if (user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />

          {/* Student routes */}
          <Route path="/student" element={
            <ProtectedRoute role="student"><StudentLayout /></ProtectedRoute>
          }>
            <Route index element={<Navigate to="/student/dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="results" element={<StudentResults />} />
            <Route path="fees" element={<StudentFees />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="timetable" element={<StudentTimetable />} />
            <Route path="notifications" element={<StudentNotifications />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          {/* Admin routes */}
          <Route path="/admin" element={
            <ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="attendance" element={<AdminAttendance />} />
            <Route path="faculty" element={<AdminFaculty />} />
            <Route path="departments" element={<AdminDepartments />} />
            <Route path="fees" element={<AdminFees />} />
            <Route path="notices" element={<AdminNotices />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </AuthProvider>
  );
}
