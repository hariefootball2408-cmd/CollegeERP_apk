import { useState } from 'react';
import { User, Mail, Phone, Building2, Calendar, Users, Pencil, Check, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { students } from '@/data/mockData';
import type { Student } from '@/types';

export function StudentProfile() {
  const [student, setStudent] = useState<Student>(students[0]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(student);
  const { toast } = useToast();

  const handleSave = () => {
    setStudent(form);
    setEditing(false);
    toast({ title: 'Profile Updated', description: 'Your changes have been saved.' });
  };

  const handleCancel = () => {
    setForm(student);
    setEditing(false);
  };

  const InfoRow = ({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) => (
    <div className="flex items-center gap-3 rounded-lg border p-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
        <Icon className="h-4 w-4 text-blue-600" />
      </div>
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Profile header */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-5 text-white shadow-lg">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-3xl font-bold backdrop-blur-sm">
            {student.name.charAt(0)}
          </div>
          <h2 className="mt-3 text-xl font-bold">{student.name}</h2>
          <p className="text-sm opacity-90">{student.rollNumber}</p>
          <p className="text-xs opacity-75">{student.department} · Semester {student.semester}</p>
        </div>
      </div>

      {/* Personal info */}
      <Card className="shadow-md">
        <CardContent className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Personal Information</h3>
            {!editing ? (
              <Button size="sm" variant="outline" onClick={() => setEditing(true)}>
                <Pencil className="mr-1.5 h-3.5 w-3.5" /> Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSave} className="bg-green-600 text-white hover:bg-green-700">
                  <Check className="mr-1 h-3.5 w-3.5" /> Save
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancel}>
                  <X className="mr-1 h-3.5 w-3.5" /> Cancel
                </Button>
              </div>
            )}
          </div>

          {editing ? (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="parentName">Parent Name</Label>
                <Input id="parentName" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="parentPhone">Parent Phone</Label>
                <Input id="parentPhone" value={form.parentPhone} onChange={(e) => setForm({ ...form, parentPhone: e.target.value })} />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <InfoRow icon={User} label="Full Name" value={student.name} />
              <InfoRow icon={Phone} label="Phone" value={student.phone} />
              <InfoRow icon={Mail} label="Email" value={student.email} />
              <InfoRow icon={Building2} label="Department" value={student.department} />
              <InfoRow icon={Calendar} label="Semester" value={`Semester ${student.semester}`} />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Parent details */}
      <Card className="shadow-md">
        <CardContent className="space-y-3 p-4">
          <h3 className="flex items-center gap-2 font-semibold">
            <Users className="h-4 w-4 text-blue-600" />
            Parent Details
          </h3>
          <InfoRow icon={User} label="Parent Name" value={student.parentName} />
          <InfoRow icon={Phone} label="Parent Phone" value={student.parentPhone} />
          <InfoRow icon={Mail} label="Parent Email" value={student.parentEmail} />
        </CardContent>
      </Card>
    </div>
  );
}
