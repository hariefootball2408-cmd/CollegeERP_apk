import { useState } from 'react';
import { Bell, CalendarOff, GraduationCap, Briefcase, Wrench, Info } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { notifications as initialNotifications } from '@/data/mockData';
import type { Notification } from '@/types';
import { cn } from '@/lib/utils';

const typeConfig: Record<Notification['type'], { icon: typeof Bell; bg: string }> = {
  holiday: { icon: CalendarOff, bg: 'bg-red-50 text-red-600 dark:bg-red-950' },
  exam: { icon: GraduationCap, bg: 'bg-amber-50 text-amber-600 dark:bg-amber-950' },
  placement: { icon: Briefcase, bg: 'bg-green-50 text-green-600 dark:bg-green-950' },
  workshop: { icon: Wrench, bg: 'bg-purple-50 text-purple-600 dark:bg-purple-950' },
  general: { icon: Info, bg: 'bg-blue-50 text-blue-600 dark:bg-blue-950' },
};

export function StudentNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Bell className="h-5 w-5 text-blue-600" />
        <h2 className="text-lg font-bold">Notifications</h2>
      </div>

      {notifications.length === 0 ? (
        <Card className="shadow-md">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Bell className="h-12 w-12 text-muted-foreground/50" />
            <p className="mt-3 text-sm text-muted-foreground">No notifications yet.</p>
          </CardContent>
        </Card>
      ) : (
        notifications.map((n) => {
          const cfg = typeConfig[n.type];
          const Icon = cfg.icon;
          return (
            <Card
              key={n.id}
              className={cn('shadow-md transition-all', !n.read && 'border-blue-200 dark:border-blue-800')}
              onClick={() => markRead(n.id)}
            >
              <CardContent className="flex gap-3 p-4">
                <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', cfg.bg)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-blue-600" />}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{n.date}</p>
                </div>
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}
