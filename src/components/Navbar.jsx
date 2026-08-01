import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6 pointer-events-none">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between w-full max-w-7xl px-5 md:px-6 py-3 bg-white/80 backdrop-blur-xl border border-slate-200/70 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.06)] pointer-events-auto"
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200/50">
            <Sparkles size={18} className="text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-tight text-slate-900">
              Aishwarya Srivastava
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Product Manager • AI & Growth
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#about" className="hover:text-blue-600 transition-colors duration-300">
            About
          </a>
          <a href="#case-studies" className="hover:text-blue-600 transition-colors duration-300">
            Case Studies
          </a>
          <a href="#process" className="hover:text-blue-600 transition-colors duration-300">
            Product Process
          </a>
          <a href="#contact" className="hover:text-blue-600 transition-colors duration-300">
            Contact
          </a>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#resume"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Resume
          </a>
          <a
            href="#case-studies"
            className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-all duration-300 active:scale-95"
          >
            View Portfolio
          </a>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar; 
