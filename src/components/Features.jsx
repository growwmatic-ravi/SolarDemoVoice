import { motion } from 'framer-motion';
import { Phone, Bot, CalendarCheck } from 'lucide-react';

const features = [
  {
    icon: Phone,
    emoji: '☎️',
    title: 'Answers Every Call',
    description:
      'Never miss a customer again. Your AI receptionist picks up instantly — day or night — with a warm, professional greeting.',
  },
  {
    icon: Bot,
    emoji: '🤖',
    title: 'Qualifies Leads',
    description:
      'Intelligently asks the right questions to identify high-value prospects, so your sales team focuses on deals that close.',
  },
  {
    icon: CalendarCheck,
    emoji: '📅',
    title: 'Books Appointments',
    description:
      'Seamlessly schedules meetings on your calendar, sends confirmations, and handles rescheduling — all hands-free.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: 'easeOut',
    },
  }),
};

export default function Features() {
  return (
    <section id="features" className="relative px-6 py-28 sm:py-36">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Everything you need,{' '}
          <span className="text-accent">automated</span>
        </h2>
        <p className="text-base text-text-secondary sm:text-lg">
          Three powerful capabilities working together to grow your business
          while you sleep.
        </p>
      </motion.div>

      {/* Feature cards */}
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="glass-card group relative overflow-hidden p-7 transition-colors duration-300 hover:border-accent/20"
          >
            {/* Hover glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-accent/5 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

            {/* Icon */}
            <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/10 bg-accent/5 text-accent">
              <feature.icon className="h-5 w-5" />
            </div>

            {/* Text */}
            <h3 className="relative mb-2 text-lg font-semibold">
              {feature.emoji} {feature.title}
            </h3>
            <p className="relative text-sm leading-relaxed text-text-secondary">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
