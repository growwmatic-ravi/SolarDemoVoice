import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer id="footer" className="relative border-t border-glass-border px-6 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center"
      >
        <p className="text-sm text-text-secondary">
          Powered by AI&nbsp;&bull;&nbsp;Built with{' '}
          <a
            href="https://vapi.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent transition-colors hover:text-accent/80"
          >
            Vapi
          </a>
        </p>

        <p className="text-xs text-text-secondary/40">
          &copy; {new Date().getFullYear()} Solar Mounts LLC. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
