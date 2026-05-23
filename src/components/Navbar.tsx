import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, User, LogIn, Lock, ArrowRight, CheckCircle } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'signin' | 'signup' }>({
    isOpen: false,
    mode: 'signin'
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Scroll effect to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detection of active sections
      const sections = ['home', 'services', 'tracking', 'pricing', 'about', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Tracking', href: '#tracking' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'About', href: '#why-choose-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 85;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setAuthModal({ isOpen: false, mode: 'signin' });
      setFormSubmitted(false);
      setEmail('');
      setPassword('');
      setFullName('');
    }, 2000);
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-slate-100' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => handleScrollTo(e, '#home')}
              className="flex items-center space-x-2 group focus:outline-none"
              id="navbar-logo"
            >
              <div className="w-8 h-8 bg-[#FF5733] rounded flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="w-4 h-4 border-2 border-white transform rotate-45"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-slate-800 tracking-tight leading-none">
                  SmartRoute<span className="text-[#FF5733]">Express</span>
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                      activeSection === link.href.replace('#', '')
                        ? 'text-[#FF5733] bg-orange-100/60 font-extrabold'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4 border-l border-slate-200 pl-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  id="btn-nav-signin"
                  onClick={() => setAuthModal({ isOpen: true, mode: 'signin' })}
                  className="text-sm font-semibold text-slate-600 hover:text-[#FF5733] transition-colors cursor-pointer"
                >
                  Login
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  id="btn-nav-signup"
                  onClick={() => setAuthModal({ isOpen: true, mode: 'signup' })}
                  className="bg-[#FF5733] text-white px-5 py-2 rounded-full text-xs font-extrabold shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-200 uppercase tracking-widest cursor-pointer"
                >
                  Book Shipment
                </motion.button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={() => setAuthModal({ isOpen: true, mode: 'signin' })}
                className="p-2 text-gray-600 hover:text-[#FF5733] rounded-lg"
                title="Sign In"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-gray-600 hover:text-[#FF5733] hover:bg-[#FF5733]/5 transition-colors focus:outline-none"
                aria-expanded={isOpen}
                id="btn-mobile-menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
              id="mobile-menu-drawer"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      activeSection === link.href.replace('#', '')
                        ? 'text-[#FF5733] bg-[#FF5733]/5 font-bold'
                        : 'text-gray-700 hover:text-[#FF5733] hover:bg-gray-50'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col space-y-3 px-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setAuthModal({ isOpen: true, mode: 'signin' });
                    }}
                    className="w-full py-3 text-center text-slate-700 hover:text-[#FF5733] font-semibold border border-slate-200 rounded-full hover:bg-slate-50 transition-colors text-sm"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setAuthModal({ isOpen: true, mode: 'signup' });
                    }}
                    className="w-full py-3 text-center text-white bg-[#FF5733] hover:bg-[#E64A19] font-bold rounded-full shadow-md shadow-orange-500/10 text-sm tracking-wide"
                  >
                    Create Account
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Auth Modal (Signin / Signup) */}
      <AnimatePresence>
        {authModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAuthModal({ ...authModal, isOpen: false })}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-slate-100"
              id="auth-modal"
            >
              {/* Header */}
              <div className="bg-[#1a1a1a] px-8 py-6 text-white relative">
                <button
                  onClick={() => setAuthModal({ ...authModal, isOpen: false })}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                  id="btn-close-auth-modal"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center space-x-2 text-[#FF5733] mb-1">
                  <div className="w-4 h-4 bg-[#FF5733] rounded-sm flex items-center justify-center">
                    <div className="w-2 h-2 border border-white transform rotate-45"></div>
                  </div>
                  <span className="text-xs font-mono font-bold tracking-widest uppercase">SmartRoute Client</span>
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight">
                  {authModal.mode === 'signin' ? 'Welcome Back' : 'Join SmartRoute'}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {authModal.mode === 'signin' 
                    ? 'Access your analytics, ship packages, and manage billing.'
                    : 'Get absolute reliability for dynamic logistics networks.'}
                </p>
              </div>

              {/* Content Form */}
              <div className="p-8">
                {formSubmitted ? (
                  <div className="py-8 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 mb-4 animate-bounce">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-800">Success!</h4>
                    <p className="text-sm text-slate-500 mt-1">
                      {authModal.mode === 'signin' 
                        ? 'Logging you into your smart dashboard...' 
                        : 'Account configured. Welcome aboard!'}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleAuthSubmit} className="space-y-4">
                    {authModal.mode === 'signup' && (
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Company / Full Name</label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            placeholder="John Doe Corporation"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:border-[#FF5733] focus:bg-white transition-all font-semibold"
                            id="auth-name-input"
                          />
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Business Email</label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:border-[#FF5733] focus:bg-white transition-all font-semibold"
                          id="auth-email-input"
                        />
                        <LogIn className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
                      <div className="relative">
                        <input
                          type="password"
                          required
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:border-[#FF5733] focus:bg-white transition-all font-semibold"
                          id="auth-password-input"
                        />
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-3 px-4 bg-[#FF5733] hover:bg-[#E64A19] text-white font-bold rounded-full shadow-lg shadow-orange-500/10 hover:shadow-xl hover:shadow-orange-500/25 transition-all flex items-center justify-center space-x-2 text-sm uppercase tracking-wider cursor-pointer"
                      id="btn-auth-submit"
                    >
                      <span>
                        {authModal.mode === 'signin' ? 'Access Core Dashboard' : 'Build Custom Route'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>

                    {/* Toggle Mode */}
                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => setAuthModal({
                          ...authModal,
                          mode: authModal.mode === 'signin' ? 'signup' : 'signin'
                        })}
                        className="text-xs text-gray-500 hover:text-[#FF5733] transition-colors font-medium focus:outline-none"
                        id="btn-toggle-auth-mode"
                      >
                        {authModal.mode === 'signin' 
                          ? "Don't have an enterprise account? Register here" 
                          : "Already custom integrated? Sign in instead"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
