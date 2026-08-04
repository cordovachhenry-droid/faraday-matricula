import React from 'react';
import { X, Mail, Phone, Clock, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 border border-slate-100 overflow-hidden relative"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Centro de Asistencia Académica</h3>
                <p className="text-xs text-slate-500">Soporte oficial Faraday + Matrícula</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body content */}
          <div className="space-y-4">
            <div className="p-4 bg-sky-50/70 rounded-xl border border-sky-100/80">
              <h4 className="text-sm font-semibold text-sky-900 mb-1 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                <span>¿Problemas para acceder a tu cuenta?</span>
              </h4>
              <p className="text-xs text-sky-800 leading-relaxed">
                Asegúrate de ingresar tu código institucional completo en el campo de usuario y verificar el uso de mayúsculas en tu contraseña.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3 text-sm text-slate-600">
                <Mail className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800">Correo de soporte técnico:</span>
                  <p className="text-slate-600 text-xs mt-0.5">soporte.matricula@faraday.edu.pe</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm text-slate-600">
                <Phone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800">Mesa de ayuda telefónica:</span>
                  <p className="text-slate-600 text-xs mt-0.5">(01) 480-2026 / Anexo 104 - 105</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm text-slate-600">
                <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800">Horario de atención:</span>
                  <p className="text-slate-600 text-xs mt-0.5">Lunes a Viernes: 08:00 hrs - 20:00 hrs | Sábados: 09:00 hrs - 13:00 hrs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm rounded-xl shadow-xs transition-colors"
            >
              Entendido
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
