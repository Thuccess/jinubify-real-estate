import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Home } from 'lucide-react';
import { motion } from 'framer-motion';

const schema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type FormData = z.infer<typeof schema>;

export const Login: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  const login = useStore((state) => state.login);
  const navigate = useNavigate();

  const onSubmit = async (data: FormData) => {
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data
    login({
      id: '123',
      name: 'John Doe',
      email: data.email,
      role: data.email.includes('admin') ? 'admin' : 'user',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop'
    });
    
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex w-full bg-white dark:bg-gray-950">
      {/* Left Panel - Branding */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:flex w-1/2 bg-gray-900 relative items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2070&auto=format&fit=crop" 
            alt="Background" 
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900/50" />
        </div>
        
        <div className="relative z-10 p-12 text-white max-w-lg">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="flex items-center gap-3 mb-8"
          >
            <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-md border border-white/20">
                <Home className="text-white h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Jinubify</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-4xl font-bold leading-tight mb-6"
          >
            Find the home that understands you.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-gray-300 text-lg leading-relaxed"
          >
            "Jinubify transformed how I looked for property. The AI recommendations were spot on, saving me weeks of searching."
          </motion.p>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-8 flex items-center gap-4"
          >
             <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-700"></div>
                <div className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-600"></div>
                <div className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-500"></div>
             </div>
             <span className="text-sm font-medium text-gray-400">Joined by 10k+ users</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Panel - Form */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-8"
      >
        <div className="w-full max-w-md space-y-8">
            <div className="text-center lg:text-left">
                 <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-8">
                    <div className="bg-primary-600 p-2 rounded-lg">
                        <Home className="text-white h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">Jinubify</span>
                 </Link>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Welcome back</h1>
                <p className="mt-2 text-gray-500 dark:text-gray-400">
                    Enter your details to access your account.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input 
                    label="Email"
                    type="email"
                    placeholder="name@example.com"
                    error={errors.email?.message}
                    {...register('email')}
                />
                
                <div>
                     <Input 
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        error={errors.password?.message}
                        {...register('password')}
                    />
                    <div className="flex justify-end mt-1">
                        <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                            Forgot password?
                        </a>
                    </div>
                </div>

                <Button type="submit" className="w-full py-3 text-base shadow-lg shadow-primary-500/20" isLoading={isSubmitting}>
                    Sign In
                </Button>
            </form>
            
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-200 dark:border-gray-800" />
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="bg-white dark:bg-gray-950 px-2 text-gray-500">Or continue with</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="w-full">Google</Button>
                <Button variant="outline" className="w-full">Apple</Button>
            </div>

            <p className="text-center text-sm text-gray-500">
                Don't have an account? {' '}
                <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-500 transition-colors">
                    Sign up for free
                </Link>
            </p>
            
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-xs text-gray-500 border border-gray-100 dark:border-gray-800">
                <p><strong>Demo Access:</strong></p>
                <p>User: user@example.com / password123</p>
                <p>Admin: admin@example.com / password123</p>
            </div>
        </div>
      </motion.div>
    </div>
  );
};