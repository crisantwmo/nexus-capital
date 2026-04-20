import { motion } from 'framer-motion';

export const Skeleton = ({ className }: { className: string }) => (
  <motion.div
    animate={{ opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    className={`bg-slate-800/50 rounded-2xl ${className}`}
  />
);