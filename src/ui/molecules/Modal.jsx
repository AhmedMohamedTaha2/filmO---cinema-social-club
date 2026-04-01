import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, children, maxWidth = 'max-w-4xl' }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-200 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden rtl" dir="rtl">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-bg/80 backdrop-blur-md"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className={`relative w-full ${maxWidth} bg-surface border border-border rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] md:max-h-screen overflow-y-auto custom-scrollbar`}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-2 left-2 md:top-4 md:left-4 z-10 p-2 bg-bg/50 backdrop-blur-md rounded-full text-white hover:bg-bg/80 transition-colors border border-white/10"
                        >
                            <X className="size-5 md:size-6" />
                        </button>

                        {children}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default Modal;
