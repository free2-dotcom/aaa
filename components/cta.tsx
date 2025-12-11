'use client';

import { motion } from 'framer-motion';
import { Button } from './ui';
import { fadeInUp } from '@/lib/motion-variants';

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] p-12 sm:p-16"
        >
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
          
          <div className="relative z-10 flex flex-col items-center text-center gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl">
              Ready to grow your affiliate business?
            </h2>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl">
              Join thousands of marketers who are already scaling their campaigns with our platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-[var(--primary)] hover:bg-white/90"
              >
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
