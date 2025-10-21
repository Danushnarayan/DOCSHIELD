import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail, Lock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// RE-ADDED: Variants to control the flip on every toggle
const containerVariants = {
  login: { rotateY: 0, transition: { type: 'spring', duration: 1.5, bounce: 0.2 } },
  register: { rotateY: 180, transition: { type: 'spring', duration: 1.5, bounce: 0.2 } },
};

const panelVariants = (isRegister) => ({
  hidden: { x: isRegister ? '100%' : '-100%', opacity: 0 },
  visible: { x: '0%', opacity: 1, transition: { type: 'spring', duration: 1, bounce: 0.4 } },
  exit: { x: isRegister ? '100%' : '-100%', opacity: 0, transition: { duration: 0.4 } }
});

const formVariants = (isRegister) => ({
    hidden: { x: isRegister ? '-100%' : '100%', opacity: 0 },
    visible: { 
        x: '0%', 
        opacity: 1, 
        transition: { 
            type: 'spring', 
            duration: 1, 
            delay: 0.3,
            staggerChildren: 0.1
        } 
    },
    exit: { x: isRegister ? '-100%' : '100%', opacity: 0, transition: { duration: 0.4 } }
});

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, duration: 1 } }
};


export default function LoginForm({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isRegister ? 'Register' : 'Login', { email, password, username });
    if (onLogin) onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1a2e]" style={{ perspective: '2000px' }}>
      <motion.div 
        className="relative w-full max-w-5xl h-[600px] rounded-2xl flex"
        // RE-ADDED: State-driven animation for the container flip
        variants={containerVariants}
        animate={isRegister ? 'register' : 'login'}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Login Side (Front of the card) */}
        <div className="absolute w-full h-full bg-[#16213e] rounded-2xl shadow-2xl shadow-primary/20 flex" style={{ backfaceVisibility: 'hidden' }}>
          <WelcomePanel key="login" title="Welcome Back!" text="To keep connected with us please login with your personal info." isRegister={false} />
          <div className="w-1/2 h-full flex items-center justify-center p-16 text-white relative">
            <AuthForm key="loginForm" title="Login" isRegister={false} setIsRegister={setIsRegister} handleSubmit={handleSubmit} />
          </div>
        </div>

        {/* Register Side (Back of the card) */}
        <div className="absolute w-full h-full bg-[#16213e] rounded-2xl shadow-2xl shadow-primary/20 flex" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div className="w-1/2 h-full flex items-center justify-center p-16 text-white relative">
            <AuthForm key="registerForm" title="Sign Up" isRegister={true} setIsRegister={setIsRegister} handleSubmit={handleSubmit} />
          </div>
          <WelcomePanel key="register" title="Welcome!" text="Enter your details to start your journey with us." isRegister={true} />
        </div>
      </motion.div>
    </div>
  );
}

const WelcomePanel = ({ title, text, isRegister }) => (
  <motion.div
    custom={isRegister}
    variants={panelVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    className="w-1/2 h-full bg-gradient-to-br from-[#6a11cb] to-[#2575fc] text-white flex flex-col items-center justify-center p-12 text-center"
    style={{ 
        clipPath: isRegister 
            ? 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)' 
            : 'polygon(0 0, 100% 0, 85% 100%, 0 100%)' 
    }}
  >
    <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-4xl font-bold mb-4"
    >
      {title}
    </motion.h1>
    <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="text-lg"
    >
      {text}
    </motion.p>
  </motion.div>
);

const AuthForm = ({ title, isRegister, handleSubmit, setIsRegister }) => (
    <motion.div
        custom={isRegister}
        variants={formVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-full"
    >
        <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 text-center">{title}</motion.h2>
        <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-6">
            {isRegister && (
                 <motion.div variants={itemVariants}><InputWithIcon Icon={User} type="text" placeholder="Username" required /></motion.div>
            )}
            <motion.div variants={itemVariants}><InputWithIcon Icon={Mail} type="email" placeholder="Email" required /></motion.div>
            <motion.div variants={itemVariants}><InputWithIcon Icon={Lock} type="password" placeholder="Password" required /></motion.div>
            <motion.div variants={itemVariants}>
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Button type="submit" className="w-full bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white h-12 text-base transition-shadow duration-300 shadow-lg hover:shadow-[#6a11cb]/50">
                        {title}
                    </Button>
                </motion.div>
            </motion.div>
        </motion.form>
        <motion.p variants={itemVariants} className="text-center text-sm text-gray-400 mt-6">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="text-[#6a11cb] hover:underline font-bold"
            >
                {isRegister ? 'Login' : 'Sign Up'}
            </button>
        </motion.p>
    </motion.div>
);

const InputWithIcon = ({ Icon, ...props }) => (
    <div className="relative">
        <Icon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <Input 
            {...props} 
            className="pl-12 bg-[#2a2a4a] border-none h-12 text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-[#6a11cb]"
        />
    </div>
);