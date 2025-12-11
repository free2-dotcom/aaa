'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui';
import { fadeInDown } from '@/lib/motion-variants';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={fadeInDown}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/80 backdrop-blur-lg border-b border-[var(--border)]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <span className="text-xl font-bold">Affiliate</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-medium hover:text-[var(--primary)] transition-colors">
                Features
              </a>
              <a href="#testimonials" className="text-sm font-medium hover:text-[var(--primary)] transition-colors">
                Testimonials
              </a>
              <a href="#pricing" className="text-sm font-medium hover:text-[var(--primary)] transition-colors">
                Pricing
              </a>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>
          
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-[var(--border)]"
          >
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-sm font-medium hover:text-[var(--primary)] transition-colors">
                Features
              </a>
              <a href="#testimonials" className="text-sm font-medium hover:text-[var(--primary)] transition-colors">
                Testimonials
              </a>
              <a href="#pricing" className="text-sm font-medium hover:text-[var(--primary)] transition-colors">
                Pricing
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-[var(--border)]">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
