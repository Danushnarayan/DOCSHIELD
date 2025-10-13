import LoginForm from '../LoginForm';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function LoginFormExample() {
  return (
    <ThemeProvider>
      <LoginForm onLogin={() => console.log('Login triggered')} />
    </ThemeProvider>
  );
}
