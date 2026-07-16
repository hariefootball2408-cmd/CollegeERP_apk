import { useNavigate } from 'react-router-dom';
import { Moon, Sun, Globe, LogOut, Bell, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/hooks/use-auth';

export function AdminSettings() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Appearance */}
      <Card className="shadow-md">
        <CardContent className="space-y-4 p-4">
          <h3 className="flex items-center gap-2 font-semibold">
            <Sun className="h-4 w-4 text-blue-600" />
            Appearance
          </h3>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? <Moon className="h-5 w-5 text-muted-foreground" /> : <Sun className="h-5 w-5 text-muted-foreground" />}
              <div>
                <Label>Dark Mode</Label>
                <p className="text-xs text-muted-foreground">Toggle dark/light theme</p>
              </div>
            </div>
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label>Language</Label>
                <p className="text-xs text-muted-foreground">Select your preferred language</p>
              </div>
            </div>
            <Select defaultValue="en" onValueChange={() => {}}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">Hindi</SelectItem>
                <SelectItem value="ta">Tamil</SelectItem>
                <SelectItem value="te">Telugu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-md">
        <CardContent className="space-y-4 p-4">
          <h3 className="flex items-center gap-2 font-semibold">
            <Bell className="h-4 w-4 text-blue-600" />
            Notifications
          </h3>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Push Notifications</Label>
              <p className="text-xs text-muted-foreground">Receive alerts on your device</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Email Notifications</Label>
              <p className="text-xs text-muted-foreground">Receive alerts via email</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Account */}
      <Card className="shadow-md">
        <CardContent className="space-y-4 p-4">
          <h3 className="flex items-center gap-2 font-semibold">
            <Shield className="h-4 w-4 text-blue-600" />
            Account
          </h3>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Admin Account</Label>
              <p className="text-xs text-muted-foreground">admin@college.com</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="destructive" className="w-full">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
