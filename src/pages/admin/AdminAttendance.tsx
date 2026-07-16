import { useState } from 'react';
import { CalendarCheck, Check, X, FileBarChart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { students, subjects } from '@/data/mockData';
import { generateAttendanceReport } from '@/services/attendanceService';
import { useToast } from '@/hooks/use-toast';

export function AdminAttendance() {
  const [subject, setSubject] = useState('sub1');
  const [date] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<Record<string, boolean>>(
    Object.fromEntries(students.map((s) => [s.id, true]))
  );
  const [report, setReport] = useState<{ subjectName: string; percentage: number }[] | null>(null);
  const { toast } = useToast();

  const handleSave = () => {
    toast({ title: 'Attendance Saved', description: `Attendance for ${subjects.find(s => s.id === subject)?.name} has been recorded.` });
  };

  const generateReport = () => {
    generateAttendanceReport('Computer Science').then(setReport);
  };

  return (
    <div className="space-y-6">
      {/* Mark attendance */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarCheck className="h-4 w-4 text-blue-600" />
            Mark Attendance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger className="w-full sm:w-56">
                <SelectValue placeholder="Select Subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((s) => (
                  <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Date: <span className="font-medium text-foreground">{date}</span></p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Roll No</TableHead>
                  <TableHead className="text-center">Present</TableHead>
                  <TableHead className="text-center">Absent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.name}</TableCell>
                    <TableCell>{s.rollNumber}</TableCell>
                    <TableCell className="text-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        className={attendance[s.id] ? 'bg-green-50 text-green-600 dark:bg-green-950' : ''}
                        onClick={() => setAttendance({ ...attendance, [s.id]: true })}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        className={!attendance[s.id] ? 'bg-red-50 text-red-600 dark:bg-red-950' : ''}
                        onClick={() => setAttendance({ ...attendance, [s.id]: false })}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            Save Attendance
          </Button>
        </CardContent>
      </Card>

      {/* Reports */}
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <FileBarChart className="h-4 w-4 text-blue-600" />
              Attendance Report
            </CardTitle>
            <Button size="sm" variant="outline" onClick={generateReport}>
              Generate Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!report ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Click "Generate Report" to view attendance percentages.
            </p>
          ) : (
            <div className="space-y-3">
              {report.map((r) => (
                <div key={r.subjectName} className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium">{r.subjectName}</span>
                  <Badge variant="outline" className={r.percentage >= 85 ? 'text-green-600' : 'text-amber-600'}>
                    {r.percentage}%
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
