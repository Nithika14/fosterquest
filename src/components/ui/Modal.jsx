import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';

export const Modal = ({ open, title, children, onClose, primaryAction }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-lg rounded-3xl bg-slate-900/95 border border-slate-700/70 shadow-soft p-6 space-y-4"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-xl font-display font-semibold text-slate-50">
                {title}
              </h2>
              <button
                aria-label="Close"
                className="rounded-full bg-slate-800/80 px-2 py-1 text-xs text-slate-300 hover:bg-slate-700/90"
                onClick={onClose}
              >
                ✕
              </button>
            </div>
            <div className="text-sm text-slate-200/90">{children}</div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="secondary" onClick={onClose}>
                {primaryAction ? 'Maybe Later' : 'Close'}
              </Button>
              {primaryAction && (
                <Button onClick={primaryAction.onClick}>{primaryAction.label}</Button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

