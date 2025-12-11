'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, SectionHeading } from './ui';
import { staggerContainer, staggerItem } from '@/lib/motion-variants';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Affiliate Marketer',
    avatar: '👩‍💼',
    content: 'This platform has completely transformed how I manage my affiliate campaigns. The analytics are incredibly detailed and the automation features save me hours every week.',
  },
  {
    name: 'Mike Chen',
    role: 'Digital Marketing Agency',
    avatar: '👨‍💻',
    content: 'We manage hundreds of affiliate links for our clients, and this tool makes it effortless. The ROI tracking is spot-on and our clients love the transparent reporting.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Content Creator',
    avatar: '👩‍🎨',
    content: 'As a content creator, I need tools that are simple yet powerful. This platform delivers on both fronts. My earnings have increased by 40% since switching.',
  },
  {
    name: 'David Park',
    role: 'E-commerce Entrepreneur',
    avatar: '👨‍💼',
    content: 'The smart link management and optimization suggestions have been game-changers for our business. Highly recommend to anyone serious about affiliate marketing.',
  },
  {
    name: 'Lisa Thompson',
    role: 'Blogger',
    avatar: '👩',
    content: 'Finally, an affiliate platform that understands what marketers need. The interface is intuitive and the support team is fantastic.',
  },
  {
    name: 'James Wilson',
    role: 'Marketing Consultant',
    avatar: '👨',
    content: 'I\'ve tried many affiliate tools, but this one stands out for its comprehensive features and ease of use. It\'s become an essential part of my workflow.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem}>
            <SectionHeading
              badge="Testimonials"
              title="Loved by marketers worldwide"
              subtitle="See what our community has to say about their experience with our platform."
            />
          </motion.div>
          
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex flex-col gap-4">
                      <p className="text-[var(--foreground)] italic">
                        &quot;{testimonial.content}&quot;
                      </p>
                      <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                        <div className="text-3xl">{testimonial.avatar}</div>
                        <div>
                          <div className="font-semibold">{testimonial.name}</div>
                          <div className="text-sm text-[var(--muted-foreground)]">
                            {testimonial.role}
                          </div>
                        </div>
                      </div>
                    </div>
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
