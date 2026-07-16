import { Users, GraduationCap, Building2, Wallet, CalendarCheck, CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { StatCard } from '@/components/StatCard';
import { adminStats, upcomingExams, notices } from '@/data/mockData';

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <StatCard title="Total Students" value={adminStats.totalStudents} icon={Users} gradient="bg-gradient-to-br from-blue-500 to-blue-600" />
        <StatCard title="Faculty" value={adminStats.totalFaculty} icon={GraduationCap} gradient="bg-gradient-to-br from-emerald-500 to-green-600" />
        <StatCard title="Departments" value={adminStats.totalDepartments} icon={Building2} gradient="bg-gradient-to-br from-amber-500 to-orange-500" />
        <StatCard title="Pending Fees" value={`₹${(adminStats.pendingFees / 1000).toFixed(0)}K`} icon={Wallet} gradient="bg-gradient-to-br from-red-500 to-rose-600" />
        <StatCard title="Attendance" value={`${adminStats.attendancePercentage}%`} icon={CalendarCheck} gradient="bg-gradient-to-br from-indigo-500 to-purple-600" />
        <StatCard title="Upcoming Events" value={adminStats.upcomingEvents} icon={CalendarDays} gradient="bg-gradient-to-br from-cyan-500 to-teal-600" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Attendance overview */}
        <Card className="shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarCheck className="h-4 w-4 text-blue-600" />
              Department Attendance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: 'Computer Science', value: 89 },
              { name: 'Electronics', value: 82 },
              { name: 'Mechanical', value: 76 },
              { name: 'Information Tech', value: 91 },
            ].map((d) => (
              <div key={d.name}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium">{d.name}</span>
                  <span className="text-muted-foreground">{d.value}%</span>
                </div>
                <Progress value={d.value} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming exams */}
        <Card className="shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarDays className="h-4 w-4 text-blue-600" />
              Upcoming Exams
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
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
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent notices */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Recent Notices</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {notices.slice(0, 4).map((n) => (
            <div key={n.id} className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{n.content}</p>
              </div>
              <span className="text-xs text-muted-foreground">{n.date}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
