import React from 'react';
import { CheckCircle, ArrowRight, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SuccessAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewVoucher: () => void;
}

export const SuccessAlertModal: React.FC<SuccessAlertModalProps> = ({
  isOpen,
  onClose,
  onViewVoucher,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 border border-slate-100 text-center space-y-6 relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Decorative Circle */}
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
            <CheckCircle className="w-12 h-12 stroke-[2.2]" />
          </div>

          {/* Title & Message */}
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Matrícula realizada correctamente.
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Tu matrícula ha sido registrada exitosamente.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => {
                onClose();
                onViewVoucher();
              }}
              className="w-full py-3.5 px-6 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-sm rounded-2xl shadow-lg shadow-sky-600/25 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Ver Constancia Registrada</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={onClose}
              className="w-full py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
