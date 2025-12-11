'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, SectionHeading } from './ui';
import { staggerContainer, staggerItem } from '@/lib/motion-variants';

const features = [
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Track every click, conversion, and commission in real-time with our powerful dashboard.',
  },
  {
    icon: '🔗',
    title: 'Smart Link Management',
    description: 'Create, organize, and optimize your affiliate links with intelligent tracking.',
  },
  {
    icon: '🤖',
    title: 'Automation Tools',
    description: 'Automate repetitive tasks and focus on growing your affiliate business.',
  },
  {
    icon: '💰',
    title: 'Revenue Optimization',
    description: 'AI-powered recommendations to maximize your earnings from every campaign.',
  },
  {
    icon: '🔒',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with 99.9% uptime guarantee for your peace of mind.',
  },
  {
    icon: '📱',
    title: 'Mobile Optimized',
    description: 'Manage your affiliate campaigns on the go with our responsive mobile interface.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem}>
            <SectionHeading
              badge="Features"
              title="Everything you need to succeed"
              subtitle="Powerful tools designed to help affiliate marketers scale their business and maximize revenue."
            />
          </motion.div>
          
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card hover className="h-full">
                  <CardHeader>
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
