import { useState } from 'react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { timetable } from '@/data/mockData';
import { cn } from '@/lib/utils';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function StudentTimetable() {
  const [activeDay, setActiveDay] = useState('Monday');
  const slots = timetable.filter((s) => s.day === activeDay);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <CalendarDays className="h-5 w-5 text-blue-600" />
        <h2 className="text-lg font-bold">Weekly Timetable</h2>
      </div>

      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map((d) => (
          <button
            key={d}
            onClick={() => setActiveDay(d)}
            className={cn(
              'whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all',
              activeDay === d
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'bg-muted text-muted-foreground hover:bg-muted/70'
            )}
          >
            {d.slice(0, 3)}
          </button>
        ))}
      </div>

      {slots.length === 0 ? (
        <Card className="shadow-md">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <CalendarDays className="h-12 w-12 text-muted-foreground/50" />
            <p className="mt-3 text-sm text-muted-foreground">No classes scheduled for {activeDay}.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {slots.map((s) => (
            <Card key={s.id} className="shadow-md">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex w-16 flex-col items-center justify-center rounded-lg bg-blue-50 py-2 dark:bg-blue-950">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="mt-1 text-[10px] font-semibold text-blue-600">{s.time.split(' - ')[0]}</span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{s.subjectName}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {s.room}
                    </span>
                    <span>{s.faculty}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
