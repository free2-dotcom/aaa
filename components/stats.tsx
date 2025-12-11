'use client';

import { motion } from 'framer-motion';
import { Stat } from './ui';
import { staggerContainer, staggerItem } from '@/lib/motion-variants';

const stats = [
  { value: '10K+', label: 'Active Users', description: 'Worldwide', trend: 'up' as const },
  { value: '$2M+', label: 'Commissions Paid', description: 'This month', trend: 'up' as const },
  { value: '99.9%', label: 'Uptime', description: 'Last 12 months', trend: 'neutral' as const },
  { value: '50+', label: 'Integrations', description: 'And growing', trend: 'up' as const },
];

export function Stats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--muted)]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="flex justify-center"
            >
              <Stat {...stat} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
