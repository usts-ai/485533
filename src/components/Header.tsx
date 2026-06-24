import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/mockData';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-[#ADD8E6]/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#accueil" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center shadow-md"
            >
              <span className="text-white font-bold text-sm">FCV</span>
            </motion.div>
            <div className="hidden sm:block">
              <span className="font-bold text-[#333333] text-lg leading-tight block">
                Franchement Ça Va
              </span>
              <span className="text-xs text-[#7D7D7D]">Bien-être & communauté</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-[#333333] group"
              >
                <span className="relative z-10 group-hover:text-[#2E7D32] transition-colors duration-300">
                  {link.label}
                </span>
                <motion.span
                  className="absolute inset-0 rounded-full bg-[#98FF98]/30 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"
                  layoutId="nav-hover"
                />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <motion.a
              href="#telecharger"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 text-sm font-semibold text-[#333333] border-2 border-[#ADD8E6] rounded-full hover:bg-[#ADD8E6]/20 transition-colors"
            >
              Se connecter
            </motion.a>
            <motion.a
              href="#telecharger"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(152,255,152,0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#98FF98] to-[#66BB6A] rounded-full shadow-lg"
            >
              Télécharger
            </motion.a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-[#F5F5F5] transition-colors"
            aria-label="Menu"
          >
            <svg className="w-6 h-6 text-[#333333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#ADD8E6]/30 overflow-hidden"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-[#333333] font-medium hover:bg-[#98FF98]/20 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-2 pt-3 mt-2 border-t border-[#E6E6FA]">
                <a
                  href="#telecharger"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-center font-semibold text-[#333333] border-2 border-[#ADD8E6] rounded-full"
                >
                  Se connecter
                </a>
                <a
                  href="#telecharger"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-center font-semibold text-white bg-gradient-to-r from-[#98FF98] to-[#66BB6A] rounded-full"
                >
                  Télécharger
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
