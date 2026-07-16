import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CalendarCheck, BookOpen, Wallet, User, Bell, ClipboardList, GraduationCap, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { notifications } from '@/data/mockData';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/student/attendance', label: 'Attendance', icon: CalendarCheck },
  { to: '/student/results', label: 'Results', icon: BookOpen },
  { to: '/student/fees', label: 'Fees', icon: Wallet },
  { to: '/student/profile', label: 'Profile', icon: User },
];

const extraLinks = [
  { to: '/student/timetable', label: 'Timetable', icon: CalendarCheck },
  { to: '/student/assignments', label: 'Assignments', icon: ClipboardList },
  { to: '/student/notifications', label: 'Notifications', icon: Bell },
];

export function StudentLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      <header className="sticky top-0 z-40 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold leading-tight">College ERP</h1>
              <p className="text-xs opacity-80">Student Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <NavLink to="/student/notifications" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold">
                  {unreadCount}
                </span>
              )}
            </NavLink>
            <button onClick={handleLogout} className="rounded-lg p-1.5 hover:bg-white/10">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto px-4 pb-2">
          {extraLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                  isActive ? 'bg-white/25 text-white' : 'text-white/80 hover:bg-white/10'
                )
              }
            >
              <l.icon className="h-3.5 w-3.5" />
              {l.label}
            </NavLink>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-5">
        <Outlet context={{ studentName: user?.name }} />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-around px-2 py-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[11px] font-medium transition-colors',
                  isActive ? 'text-blue-600' : 'text-muted-foreground'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg transition-colors', isActive && 'bg-blue-50 dark:bg-blue-950')}>
                    <item.icon className="h-4 w-4" />
                  </div>
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
