import { useState } from 'react';
import { Upload, FileText, Calendar, ClipboardList } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { assignments as initialAssignments } from '@/data/mockData';
import type { Assignment } from '@/types';
import { cn } from '@/lib/utils';

export function StudentAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const { toast } = useToast();

  const handleUpload = (id: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setAssignments((prev) =>
          prev.map((a) =>
            a.id === id ? { ...a, status: 'submitted', fileName: file.name } : a
          )
        );
        toast({ title: 'Assignment Submitted', description: `${file.name} uploaded successfully.` });
      }
    };
    input.click();
  };

  const statusColors: Record<Assignment['status'], string> = {
    pending: 'bg-amber-50 text-amber-600 dark:bg-amber-950',
    submitted: 'bg-blue-50 text-blue-600 dark:bg-blue-950',
    graded: 'bg-green-50 text-green-600 dark:bg-green-950',
    overdue: 'bg-red-50 text-red-600 dark:bg-red-950',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <ClipboardList className="h-5 w-5 text-blue-600" />
        <h2 className="text-lg font-bold">Assignments</h2>
      </div>

      {assignments.length === 0 ? (
        <Card className="shadow-md">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <ClipboardList className="h-12 w-12 text-muted-foreground/50" />
            <p className="mt-3 text-sm text-muted-foreground">No assignments yet.</p>
          </CardContent>
        </Card>
      ) : (
        assignments.map((a) => (
          <Card key={a.id} className="shadow-md">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge className={cn('capitalize', statusColors[a.status])} variant="outline">
                      {a.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{a.subjectName}</span>
                  </div>
                  <h3 className="mt-2 font-semibold">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                Due: {a.dueDate}
              </div>

              {a.fileName && (
                <div className="mt-2 flex items-center gap-2 rounded-lg bg-muted/50 p-2 text-sm">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span className="truncate">{a.fileName}</span>
                </div>
              )}

              {(a.status === 'pending' || a.status === 'overdue') && (
                <Button
                  onClick={() => handleUpload(a.id)}
                  className="mt-3 w-full"
                  variant="outline"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Submission
                </Button>
              )}
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
