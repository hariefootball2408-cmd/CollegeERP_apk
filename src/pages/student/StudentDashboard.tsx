import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, BookOpen, TrendingUp, Clock, MapPin, Award, Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { getStudentProfile } from '@/services/authService';
import { todayClasses, upcomingExams, notifications, attendanceRecords } from '@/data/mockData';
import type { Student } from '@/types';
import { cn } from '@/lib/utils';

export function StudentDashboard() {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentProfile('student', 's1').then((s) => {
      setStudent(s);
      setLoading(false);
    });
  }, []);

  if (loading || !student) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Profile header */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-5 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-xl font-bold backdrop-blur-sm">
            {student.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-bold">{student.name}</h2>
            <p className="text-sm opacity-90">{student.rollNumber} · {student.department}</p>
            <p className="text-xs opacity-75">Semester {student.semester}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/15 p-3 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4" />
              <span className="text-xs opacity-90">Attendance</span>
            </div>
            <p className="mt-1 text-xl font-bold">{student.attendancePercentage}%</p>
          </div>
          <div className="rounded-xl bg-white/15 p-3 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span className="text-xs opacity-90">GPA</span>
            </div>
            <p className="mt-1 text-xl font-bold">{student.gpa}</p>
          </div>
        </div>
      </div>

      {/* Today's classes */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="h-4 w-4 text-blue-600" />
              Today's Classes
            </CardTitle>
            <Link to="/student/timetable" className="text-xs text-blue-600 hover:underline">
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {todayClasses.map((c) => (
            <div key={c.id} className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-muted-foreground">{c.time.split(' - ')[0]}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{c.subjectName}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {c.room} · {c.faculty}
                </div>
              </div>
              <Badge
                variant={c.status === 'completed' ? 'secondary' : c.status === 'ongoing' ? 'default' : 'outline'}
                className={cn(c.status === 'ongoing' && 'bg-green-500 text-white')}
              >
                {c.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Attendance overview */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              Attendance Overview
            </CardTitle>
            <Link to="/student/attendance" className="text-xs text-blue-600 hover:underline">
              Details
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {attendanceRecords.slice(0, 2).map((a) => (
            <div key={a.subjectId}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium">{a.subjectName}</span>
                <span className="text-muted-foreground">{a.percentage}%</span>
              </div>
              <Progress value={a.percentage} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Upcoming exams */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-blue-600" />
            Upcoming Exams
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {upcomingExams.map((e) => (
            <div key={e.id} className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex h-10 w-10 flex-col items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                <span className="text-[10px] font-bold text-blue-600">JUL</span>
                <span className="text-sm font-bold text-blue-600">{e.date.split('-')[2]}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{e.subjectName}</p>
                <p className="text-xs text-muted-foreground">{e.time} · {e.venue}</p>
              </div>
              <Badge variant="outline" className="capitalize">{e.type}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="h-4 w-4 text-blue-600" />
              Notifications
            </CardTitle>
            <Link to="/student/notifications" className="text-xs text-blue-600 hover:underline">
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {notifications.slice(0, 3).map((n) => (
            <div key={n.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted/50">
              <div className={cn(
                'flex h-8 w-8 items-center justify-center rounded-lg',
                n.type === 'holiday' ? 'bg-red-50 text-red-600 dark:bg-red-950' :
                n.type === 'exam' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950' :
                n.type === 'placement' ? 'bg-green-50 text-green-600 dark:bg-green-950' :
                'bg-purple-50 text-purple-600 dark:bg-purple-950'
              )}>
                <Bell className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{n.message}</p>
              </div>
              {!n.read && <div className="h-2 w-2 rounded-full bg-blue-600" />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
