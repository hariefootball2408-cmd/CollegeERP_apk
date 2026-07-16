import { useState } from 'react';
import { Plus, Pencil, Trash2, Bell, Calendar, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { notices as initialNotices } from '@/data/mockData';
import type { Notice } from '@/types';
import { cn } from '@/lib/utils';

const typeColors: Record<Notice['type'], string> = {
  holiday: 'bg-red-50 text-red-600 dark:bg-red-950',
  exam: 'bg-amber-50 text-amber-600 dark:bg-amber-950',
  placement: 'bg-green-50 text-green-600 dark:bg-green-950',
  workshop: 'bg-purple-50 text-purple-600 dark:bg-purple-950',
  general: 'bg-blue-50 text-blue-600 dark:bg-blue-950',
};

export function AdminNotices() {
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: '', content: '', type: 'general' as Notice['type'], scheduledFor: '' });
  const { toast } = useToast();

  const openAdd = () => {
    setEditingId(null);
    setForm({ title: '', content: '', type: 'general', scheduledFor: '' });
    setDialogOpen(true);
  };

  const openEdit = (n: Notice) => {
    setEditingId(n.id);
    setForm({ title: n.title, content: n.content, type: n.type, scheduledFor: n.scheduledFor ?? '' });
    setDialogOpen(true);
  };

  const handleSave = () => {
    const status: Notice['status'] = form.scheduledFor ? 'scheduled' : 'published';
    if (editingId) {
      setNotices((prev) => prev.map((n) =>
        n.id === editingId ? { ...n, ...form, status, scheduledFor: form.scheduledFor || undefined } : n
      ));
      toast({ title: 'Notice Updated', description: `${form.title} has been updated.` });
    } else {
      setNotices((prev) => [...prev, {
        id: `no${Date.now()}`,
        title: form.title,
        content: form.content,
        type: form.type,
        date: new Date().toISOString().split('T')[0],
        status,
        scheduledFor: form.scheduledFor || undefined,
      }]);
      toast({ title: 'Notice Created', description: `${form.title} has been ${status}.` });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
    toast({ title: 'Notice Deleted', description: 'The notice has been removed.' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Notice Management</h2>
        <Button onClick={openAdd} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <Plus className="mr-1.5 h-4 w-4" /> Create Notice
        </Button>
      </div>

      <div className="space-y-3">
        {notices.map((n) => (
          <Card key={n.id} className="shadow-md">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-1 gap-3">
                  <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', typeColors[n.type])}>
                    <Bell className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{n.title}</p>
                      <Badge variant="outline" className={cn('capitalize', typeColors[n.type])}>{n.type}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{n.content}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {n.date}</span>
                      {n.scheduledFor && (
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Scheduled: {n.scheduledFor}</span>
                      )}
                      <Badge variant="secondary" className="capitalize">{n.status}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => openEdit(n)}>
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(n.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Notice' : 'Create Notice'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-1.5">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Content</Label>
              <Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={4} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as Notice['type'] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="holiday">Holiday</SelectItem>
                    <SelectItem value="exam">Exam</SelectItem>
                    <SelectItem value="placement">Placement</SelectItem>
                    <SelectItem value="workshop">Workshop</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Schedule For (optional)</Label>
                <Input type="date" value={form.scheduledFor} onChange={(e) => setForm({ ...form, scheduledFor: e.target.value })} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              {editingId ? 'Update' : 'Publish'} Notice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
