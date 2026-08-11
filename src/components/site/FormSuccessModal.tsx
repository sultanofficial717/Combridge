"use client";

import { CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FormSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export function FormSuccessModal({
  isOpen,
  onClose,
  title = "Submission Successful!",
  message = "Thank you for reaching out to Comridge. Our team has received your details and will contact you shortly.",
}: FormSuccessModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="sap-card relative w-full max-w-md border border-[#b7ff33]/40 bg-[#141419] p-8 md:p-10 text-center space-y-6 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden z-10"
          >
            {/* Background Ambient Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#b7ff33]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Icon */}
            <div className="grid h-16 w-16 place-items-center rounded-full bg-[#b7ff33]/20 text-[#b7ff33] border border-[#b7ff33]/40 mx-auto shadow-[0_0_30px_rgba(183,255,51,0.4)]">
              <CheckCircle2 size={34} />
            </div>

            {/* Content */}
            <div className="space-y-3">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
                {title}
              </h3>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xs mx-auto">
                {message}
              </p>
            </div>

            {/* Button */}
            <div className="pt-2">
              <button
                onClick={onClose}
                className="sap-btn-lime w-full text-sm py-3.5 px-6 font-bold cursor-pointer"
              >
                Got it, Thanks!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
