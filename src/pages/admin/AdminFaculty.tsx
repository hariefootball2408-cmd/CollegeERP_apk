import { useState } from 'react';
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { faculty as initialFaculty, departments } from '@/data/mockData';
import type { Faculty } from '@/types';

const emptyFaculty: Omit<Faculty, 'id'> = {
  name: '', email: '', phone: '', department: 'Computer Science', subjects: [], designation: 'Assistant Professor',
};

export function AdminFaculty() {
  const [faculty, setFaculty] = useState<Faculty[]>(initialFaculty);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Faculty, 'id'>>(emptyFaculty);
  const [subjectInput, setSubjectInput] = useState('');
  const { toast } = useToast();

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyFaculty);
    setDialogOpen(true);
  };

  const openEdit = (f: Faculty) => {
    setEditingId(f.id);
    const { id: _id, ...rest } = f;
    void _id;
    setForm(rest);
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingId) {
      setFaculty((prev) => prev.map((f) => (f.id === editingId ? { ...f, ...form } : f)));
      toast({ title: 'Faculty Updated', description: `${form.name} has been updated.` });
    } else {
      setFaculty((prev) => [...prev, { ...form, id: `f${Date.now()}` }]);
      toast({ title: 'Faculty Added', description: `${form.name} has been added.` });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setFaculty((prev) => prev.filter((f) => f.id !== id));
    toast({ title: 'Faculty Deleted', description: 'The faculty record has been removed.' });
  };

  const addSubject = () => {
    if (subjectInput.trim()) {
      setForm({ ...form, subjects: [...form.subjects, subjectInput.trim()] });
      setSubjectInput('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Faculty Management</h2>
        <Button onClick={openAdd} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <Plus className="mr-1.5 h-4 w-4" /> Add Faculty
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {faculty.map((f) => (
          <Card key={f.id} className="shadow-md">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600 dark:bg-blue-950">
                    {f.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{f.name}</p>
                    <p className="text-xs text-muted-foreground">{f.designation}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => openEdit(f)}>
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(f.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <div className="mt-3 space-y-1.5 text-sm">
                <p className="text-muted-foreground">{f.email}</p>
                <p className="text-muted-foreground">{f.phone}</p>
                <Badge variant="outline">{f.department}</Badge>
              </div>
              <div className="mt-3">
                <p className="mb-1 flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <BookOpen className="h-3 w-3" /> Subjects
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {f.subjects.map((s) => (
                    <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Faculty' : 'Add Faculty'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-1.5">
              <Label>Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Department</Label>
                <Select value={form.department} onValueChange={(v) => setForm({ ...form, department: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => (
                      <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Designation</Label>
                <Select value={form.designation} onValueChange={(v) => setForm({ ...form, designation: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Professor">Professor</SelectItem>
                    <SelectItem value="Associate Professor">Associate Professor</SelectItem>
                    <SelectItem value="Assistant Professor">Assistant Professor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Assign Subjects</Label>
              <div className="flex gap-2">
                <Input
                  value={subjectInput}
                  onChange={(e) => setSubjectInput(e.target.value)}
                  placeholder="Enter subject name"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSubject())}
                />
                <Button type="button" onClick={addSubject} variant="outline">Add</Button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {form.subjects.map((s) => (
                  <Badge key={s} variant="secondary" className="gap-1">
                    {s}
                    <button
                      onClick={() => setForm({ ...form, subjects: form.subjects.filter(x => x !== s) })}
                      className="ml-1 hover:text-destructive"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              {editingId ? 'Update' : 'Add'} Faculty
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
