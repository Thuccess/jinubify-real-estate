import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Home, User, LogOut, Sun, Moon, Menu, X, Phone, MapPin, Mail, Shield } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, theme, toggleTheme } = useStore();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  
  // Check if user has admin access
  const isAdmin = user && ['super_admin', 'admin', 'manager', 'agent'].includes(user.role);

  const navLinks = [
    { name: 'Properties', path: '/properties' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="bg-primary-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-200 shadow-lg shadow-primary-500/20">
                <Home className="text-white h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-primary-900 dark:text-white leading-none">
                  Jinubify
                </span>
                <span className="text-[10px] font-medium tracking-widest text-secondary-600 uppercase">Real Estate</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className="relative group py-2">
                  <span className={`text-sm font-medium transition-colors ${isActive(link.path) ? 'text-primary-700 dark:text-white' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-white'}`}>
                    {link.name}
                  </span>
                  {isActive(link.path) && (
                    <motion.div layoutId="underline" className="absolute left-0 right-0 bottom-0 h-0.5 bg-secondary-500 rounded-full" />
                  )}
                </Link>
              ))}
              
              <div className="h-6 w-px bg-gray-200 dark:bg-gray-800" />

              <button 
                onClick={toggleTheme} 
                className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-all duration-200"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              {user ? (
                <div className="flex items-center space-x-4 pl-2">
                  <Link to="/dashboard">
                    <Button variant="ghost" size="sm" className={isActive('/dashboard') ? 'bg-gray-100 dark:bg-gray-800' : ''}>
                      Dashboard
                    </Button>
                  </Link>
                  {isAdmin && (
                     <Link to="/admin">
                     <Button variant="ghost" size="sm" className={`flex items-center gap-2 ${isActive('/admin') ? 'bg-gray-100 dark:bg-gray-800 text-primary-600' : ''}`}>
                       <Shield size={14} /> Admin
                     </Button>
                   </Link>
                  )}
                  <div className="flex items-center space-x-3 border-l border-gray-200 dark:border-gray-800 pl-4">
                    <img src={user.avatar} alt="User" className="h-9 w-9 rounded-full ring-2 ring-secondary-500 shadow-sm object-cover" />
                    <button onClick={logout} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                      <LogOut size={18} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link to="/login">
                    <Button variant="ghost" size="sm">Login</Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="primary" size="sm" className="bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-600/25">Get Started</Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600 dark:text-gray-300">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} className="block text-lg font-medium text-gray-900 dark:text-white hover:text-primary-600" onClick={() => setIsMenuOpen(false)}>
                    {link.name}
                  </Link>
                ))}
                
                <div className="flex items-center justify-between py-4 border-t border-gray-100 dark:border-gray-800">
                   <span className="text-gray-700 dark:text-gray-300">Appearance</span>
                   <button onClick={toggleTheme} className="p-2 rounded-full bg-gray-100 dark:bg-gray-800">
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                  </button>
                </div>

                {user ? (
                  <>
                    <Link to="/dashboard" className="block text-gray-700 dark:text-gray-300 py-2" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                    {isAdmin && <Link to="/admin" className="block text-gray-700 dark:text-gray-300 py-2" onClick={() => setIsMenuOpen(false)}>Admin Portal</Link>}
                    <Button variant="outline" size="md" onClick={logout} className="w-full mt-4">Log Out</Button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}><Button variant="outline" className="w-full">Login</Button></Link>
                    <Link to="/register" onClick={() => setIsMenuOpen(false)}><Button variant="primary" className="w-full">Get Started</Button></Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                 <div className="bg-white/10 p-1.5 rounded-lg border border-white/20">
                  <Home className="text-secondary-500 h-5 w-5" />
                </div>
                <span className="text-xl font-bold text-white">Jinubify Real Estate</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Your trusted partner for premium real estate in Uganda. Whether you are looking for a dream home in Muyenga or investment land in Entebbe, we guide you every step of the way.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-secondary-500 mb-6 uppercase tracking-wider text-sm">Property</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/properties" className="hover:text-white transition-colors">All Listings</Link></li>
                <li><Link to="/featured" className="hover:text-white transition-colors">Featured Homes</Link></li>
                <li><Link to="/new-listings" className="hover:text-white transition-colors">Just Listed</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Property Management</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-secondary-500 mb-6 uppercase tracking-wider text-sm">Company</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Real Estate News</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-secondary-500 mb-6 uppercase tracking-wider text-sm">Get in Touch</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-center"><Mail size={16} className="mr-2 text-secondary-500"/> info@jinubify.ug</li>
                <li className="flex items-center"><Phone size={16} className="mr-2 text-secondary-500"/> +256 700 123 456</li>
                <li className="flex items-start"><MapPin size={16} className="mr-2 mt-1 text-secondary-500"/> Plot 45, Acacia Avenue,<br/>Kololo, Kampala</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Jinubify Real Estate Ltd. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};