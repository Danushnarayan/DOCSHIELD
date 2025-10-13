import { Shield, Moon, Sun, Upload, History, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { Link, useLocation } from 'wouter';

export default function Header({ isAuthenticated = true }) {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate rounded-md px-3 py-2 -ml-3" data-testid="link-home">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">DocShield</span>
            </a>
          </Link>

          {isAuthenticated && (
            <nav className="hidden md:flex items-center gap-2">
              <Link href="/upload">
                <a
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate ${
                    location === '/upload' ? 'bg-accent text-accent-foreground' : ''
                  }`}
                  data-testid="link-upload"
                >
                  <Upload className="h-4 w-4" />
                  Upload
                </a>
              </Link>
              <Link href="/history">
                <a
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate ${
                    location === '/history' ? 'bg-accent text-accent-foreground' : ''
                  }`}
                  data-testid="link-history"
                >
                  <History className="h-4 w-4" />
                  History
                </a>
              </Link>
            </nav>
          )}

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>

            {isAuthenticated && (
              <Button variant="ghost" size="icon" data-testid="button-logout">
                <LogOut className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
