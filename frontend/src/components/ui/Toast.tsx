import { AnimatePresence, motion } from 'framer-motion';

interface ToastProps {
  content: string;
  type: 'success' | 'error' | 'info';
}

const styles = {
  success: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100',
  error: 'border-rose-400/40 bg-rose-500/10 text-rose-100',
  info: 'border-sky-400/40 bg-sky-500/10 text-sky-100',
};

const Toast = ({ content, type }: ToastProps) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className={`blur-card rounded-3xl border p-4 shadow-soft ${styles[type]}`}
      >
        <p className="text-sm leading-6">{content}</p>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
