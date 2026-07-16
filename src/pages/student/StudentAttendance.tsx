import { useEffect, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { getAttendanceByStudent } from '@/services/attendanceService';
import type { AttendanceRecord } from '@/types';
import { cn } from '@/lib/utils';

export function StudentAttendance() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAttendanceByStudent('s1').then((r) => {
      setRecords(r);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    );
  }

  const overall = Math.round(
    records.reduce((s, r) => s + r.percentage, 0) / records.length
  );

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-5 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Overall Attendance</p>
            <p className="mt-1 text-4xl font-bold">{overall}%</p>
          </div>
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <CalendarCheck className="h-8 w-8" />
          </div>
        </div>
        <Progress value={overall} className="mt-4 h-2 bg-white/20" />
      </div>

      <h3 className="text-sm font-semibold text-muted-foreground">Subject-wise Attendance</h3>

      {records.map((r) => {
        const color = r.percentage >= 90 ? 'bg-green-500' : r.percentage >= 75 ? 'bg-blue-500' : 'bg-amber-500';
        return (
          <Card key={r.subjectId} className="shadow-md">
            <CardContent className="p-4">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{r.subjectName}</p>
                  <p className="text-xs text-muted-foreground">
                    {r.attendedClasses} / {r.totalClasses} classes attended
                  </p>
                </div>
                <span className={cn(
                  'rounded-lg px-3 py-1 text-sm font-bold text-white',
                  color
                )}>
                  {r.percentage}%
                </span>
              </div>
              <Progress value={r.percentage} className={cn('h-2.5', color)} />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
