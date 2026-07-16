import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, CalendarCheck, Wallet, Building2 } from 'lucide-react';

const studentData = [
  { name: 'CS', students: 120 },
  { name: 'EC', students: 80 },
  { name: 'ME', students: 95 },
  { name: 'IT', students: 60 },
];

const attendanceData = [
  { month: 'Jan', percentage: 85 },
  { month: 'Feb', percentage: 88 },
  { month: 'Mar', percentage: 82 },
  { month: 'Apr', percentage: 90 },
  { month: 'May', percentage: 87 },
  { month: 'Jun', percentage: 89 },
  { month: 'Jul', percentage: 87 },
];

const feeData = [
  { name: 'Collected', value: 425000 },
  { name: 'Pending', value: 185000 },
];

const deptPerformance = [
  { name: 'CS', gpa: 8.7 },
  { name: 'EC', gpa: 8.1 },
  { name: 'ME', gpa: 7.9 },
  { name: 'IT', gpa: 8.5 },
];

const COLORS = ['#3b82f6', '#f59e0b'];

export function AdminReports() {
  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { title: 'Total Students', value: 355, icon: Users, color: 'from-blue-500 to-blue-600' },
          { title: 'Avg Attendance', value: '87%', icon: CalendarCheck, color: 'from-emerald-500 to-green-600' },
          { title: 'Fees Collected', value: '₹4.25L', icon: Wallet, color: 'from-amber-500 to-orange-500' },
          { title: 'Departments', value: 4, icon: Building2, color: 'from-indigo-500 to-purple-600' },
        ].map((s) => (
          <Card key={s.title} className="overflow-hidden border-0 shadow-md">
            <div className={`flex items-center justify-between bg-gradient-to-br ${s.color} p-4 text-white`}>
              <div>
                <p className="text-xs opacity-90">{s.title}</p>
                <p className="mt-1 text-xl font-bold">{s.value}</p>
              </div>
              <s.icon className="h-6 w-6 opacity-80" />
            </div>
          </Card>
        ))}
      </div>

      {/* Student report */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4 text-blue-600" />
            Student Report by Department
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={studentData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid hsl(var(--border))' }} />
              <Bar dataKey="students" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Attendance report */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarCheck className="h-4 w-4 text-blue-600" />
            Attendance Report (Monthly Trend)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} domain={[70, 100]} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid hsl(var(--border))' }} />
              <Line type="monotone" dataKey="percentage" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Fee report */}
        <Card className="shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Wallet className="h-4 w-4 text-blue-600" />
              Fee Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={feeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {feeData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid hsl(var(--border))' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department report */}
        <Card className="shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Building2 className="h-4 w-4 text-blue-600" />
              Department Report (Avg GPA)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={deptPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis type="number" domain={[0, 10]} tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid hsl(var(--border))' }} />
                <Bar dataKey="gpa" fill="#6366f1" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
