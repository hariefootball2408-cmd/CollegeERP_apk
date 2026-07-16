import { useEffect, useState } from 'react';
import { Award, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getResultsByStudent, calculateCGPA } from '@/services/resultService';
import type { Result } from '@/types';

export function StudentResults() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getResultsByStudent('s1').then((r) => {
      setResults(r);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-28 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const cgpa = calculateCGPA(results);
  const totalMarks = results.reduce((s, r) => s + r.totalMarks, 0);

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-5 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <Award className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm opacity-90">Current CGPA</p>
            <p className="text-4xl font-bold">{cgpa}</p>
            <p className="text-xs opacity-75">Semester 5 · {results.length} subjects</p>
          </div>
        </div>
      </div>

      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            Semester 5 Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead className="text-center">Internal</TableHead>
                  <TableHead className="text-center">External</TableHead>
                  <TableHead className="text-center">Grade</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>
                      <p className="font-medium">{r.subjectName}</p>
                      <p className="text-xs text-muted-foreground">{r.subjectCode}</p>
                    </TableCell>
                    <TableCell className="text-center">{r.internalMarks}</TableCell>
                    <TableCell className="text-center">{r.externalMarks}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="font-bold">{r.grade}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={r.status === 'pass' ? 'default' : 'destructive'}
                        className={r.status === 'pass' ? 'bg-green-500 text-white' : ''}>
                        {r.status === 'pass' ? 'Pass' : 'Fail'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg bg-muted/50 p-3">
            <span className="text-sm font-medium">Total Marks</span>
            <span className="text-sm font-bold">{totalMarks} / {results.length * 100}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
