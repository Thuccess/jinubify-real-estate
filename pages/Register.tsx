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
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type FormData = z.infer<typeof schema>;

export const Register: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  const login = useStore((state) => state.login);
  const navigate = useNavigate();

  const onSubmit = async (data: FormData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    login({
      id: '124',
      name: data.name,
      email: data.email,
      role: 'user',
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
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop" 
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
            Join the exclusive community.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-gray-300 text-lg leading-relaxed"
          >
            Create an account to save your favorite properties, get instant alerts, and receive personalized AI recommendations.
          </motion.p>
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
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Create account</h1>
                <p className="mt-2 text-gray-500 dark:text-gray-400">
                    Start your journey to finding the perfect home.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input 
                    label="Full Name"
                    placeholder="John Doe"
                    error={errors.name?.message}
                    {...register('name')}
                />

                <Input 
                    label="Email"
                    type="email"
                    placeholder="name@example.com"
                    error={errors.email?.message}
                    {...register('email')}
                />
                
                <Input 
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.password?.message}
                    {...register('password')}
                />

                <Input 
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword')}
                />

                <Button type="submit" className="w-full py-3 text-base shadow-lg shadow-primary-500/20" isLoading={isSubmitting}>
                    Create Account
                </Button>
            </form>
            
            <p className="text-center text-sm text-gray-500">
                Already have an account? {' '}
                <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-500 transition-colors">
                    Sign in
                </Link>
            </p>
        </div>
      </motion.div>
    </div>
  );
};