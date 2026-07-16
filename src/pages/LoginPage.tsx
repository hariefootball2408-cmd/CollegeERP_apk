import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User as UserIcon, Shield, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [email, setEmail] = useState('student@college.com');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const switchRole = (r: 'student' | 'admin') => {
    setRole(r);
    if (r === 'student') {
      setEmail('student@college.com');
      setPassword('123456');
    } else {
      setEmail('admin@college.com');
      setPassword('admin123');
    }
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800">
      <div className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-6 text-center text-white">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold">College ERP</h1>
            <p className="mt-1 text-sm opacity-80">Enterprise Resource Planning System</p>
          </div>

          <Card className="overflow-hidden border-0 shadow-2xl">
            {/* Role toggle */}
            <div className="grid grid-cols-2 gap-1 bg-muted p-1">
              {(['student', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => switchRole(r)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all',
                    role === r
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {r === 'student' ? <UserIcon className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                  {r === 'student' ? 'Student' : 'Admin'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9"
                    placeholder="you@college.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:from-blue-700 hover:to-indigo-700"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : `Login as ${role === 'student' ? 'Student' : 'Admin'}`}
              </Button>

              <div className="rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">Demo Credentials:</p>
                <p className="mt-1">Student: student@college.com / 123456</p>
                <p>Admin: admin@college.com / admin123</p>
              </div>
            </form>
          </Card>

          <p className="mt-4 text-center text-xs text-white/70">
            © 2026 College ERP. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
