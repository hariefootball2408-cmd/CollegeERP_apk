import { useState } from 'react';
import { Plus, Building2, Users, GraduationCap, Pencil, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { departments as initialDepts, faculty } from '@/data/mockData';
import type { Department } from '@/types';

export function AdminDepartments() {
  const [departments, setDepartments] = useState<Department[]>(initialDepts);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', code: '', hodId: '' });
  const { toast } = useToast();

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', code: '', hodId: faculty[0].id });
    setDialogOpen(true);
  };

  const openEdit = (d: Department) => {
    setEditingId(d.id);
    setForm({ name: d.name, code: d.code, hodId: d.hodId });
    setDialogOpen(true);
  };

  const handleSave = () => {
    const hod = faculty.find((f) => f.id === form.hodId);
    if (editingId) {
      setDepartments((prev) => prev.map((d) =>
        d.id === editingId ? { ...d, name: form.name, code: form.code, hodId: form.hodId, hodName: hod?.name ?? '' } : d
      ));
      toast({ title: 'Department Updated', description: `${form.name} has been updated.` });
    } else {
      setDepartments((prev) => [...prev, {
        id: `d${Date.now()}`, name: form.name, code: form.code,
        hodId: form.hodId, hodName: hod?.name ?? '', facultyCount: 0, studentCount: 0,
      }]);
      toast({ title: 'Department Created', description: `${form.name} has been created.` });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    toast({ title: 'Department Deleted', description: 'The department has been removed.' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Department Management</h2>
        <Button onClick={openAdd} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <Plus className="mr-1.5 h-4 w-4" /> Add Department
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {departments.map((d) => (
          <Card key={d.id} className="shadow-md">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">{d.name}</p>
                    <Badge variant="outline" className="mt-0.5">{d.code}</Badge>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => openEdit(d)}>
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(d.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-muted/50 p-2">
                  <GraduationCap className="mx-auto h-4 w-4 text-blue-600" />
                  <p className="mt-1 text-lg font-bold">{d.facultyCount}</p>
                  <p className="text-[10px] text-muted-foreground">Faculty</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-2">
                  <Users className="mx-auto h-4 w-4 text-blue-600" />
                  <p className="mt-1 text-lg font-bold">{d.studentCount}</p>
                  <p className="text-[10px] text-muted-foreground">Students</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-2">
                  <Users className="mx-auto h-4 w-4 text-blue-600" />
                  <p className="mt-1 text-[10px] font-bold leading-tight">{d.hodName}</p>
                  <p className="text-[10px] text-muted-foreground">HOD</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Department' : 'Add Department'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-1.5">
              <Label>Department Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Department Code</Label>
              <Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Assign HOD</Label>
              <Select value={form.hodId} onValueChange={(v) => setForm({ ...form, hodId: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {faculty.map((f) => (
                    <SelectItem key={f.id} value={f.id}>{f.name} ({f.designation})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              {editingId ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
