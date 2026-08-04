import React from 'react';
import { StoredEnrollment } from '../data/enrollmentStorage';
import { X, UserCheck, Calendar, Clock, CheckCircle, GraduationCap, BookOpen, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TeacherDetailModalProps {
  enrollment: StoredEnrollment | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherDetailModal: React.FC<TeacherDetailModalProps> = ({
  enrollment,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !enrollment) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto font-['Poppins',sans-serif]"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl my-6 border border-slate-100 overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2 pr-10">
              <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 text-xs font-bold rounded-full uppercase tracking-wider">
                DETALLE DE MATRÍCULA ACADÉMICA
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {enrollment.studentName}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span>Código: <strong className="text-sky-700 font-mono font-bold">{enrollment.studentCode}</strong></span>
                <span>•</span>
                <span>Carrera: <strong className="text-slate-800 font-semibold">{enrollment.career}</strong></span>
                <span>•</span>
                <span>Semestre: <strong className="text-slate-800 font-semibold">{enrollment.semester}</strong></span>
              </div>
            </div>

            {/* Info Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">ESTADO</span>
                <span className="inline-flex items-center space-x-1 text-emerald-700 font-extrabold text-sm mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{enrollment.status}</span>
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">FECHA DE MATRÍCULA</span>
                <span className="text-sm font-extrabold text-slate-800 mt-0.5 block">{enrollment.date}</span>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">HORA</span>
                <span className="text-sm font-extrabold text-slate-800 mt-0.5 block">{enrollment.time}</span>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">TOTAL CRÉDITOS</span>
                <span className="text-sm font-extrabold text-sky-700 mt-0.5 block">{enrollment.totalCredits} Créditos</span>
              </div>
            </div>

            {/* Enrolled Courses Table */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-sky-600" />
                <span>Asignaturas Matriculadas ({enrollment.selectedSchedules.length})</span>
              </h3>

              <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                      <tr>
                        <th className="py-3.5 px-4">Asignatura</th>
                        <th className="py-3.5 px-4 text-center">Sección</th>
                        <th className="py-3.5 px-4">Horario</th>
                        <th className="py-3.5 px-4">Modalidad</th>
                        <th className="py-3.5 px-4">Docente</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {enrollment.selectedSchedules.map(({ course, schedule }) => (
                        <tr key={course.id} className="hover:bg-slate-50/70">
                          <td className="py-4 px-4 font-bold text-slate-900">
                            {course.name}
                            <span className="block text-[11px] text-slate-400 font-normal font-mono">
                              {course.code} • {course.credits} cr.
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center font-mono font-bold text-sky-700">
                            Sec. {schedule.section}
                          </td>
                          <td className="py-4 px-4 font-semibold text-slate-800">
                            {schedule.timeSlot}
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                              {schedule.modality}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-slate-700 font-medium">
                            Henry Cordova
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Código Transacción: <strong className="font-mono text-slate-600">{enrollment.transactionCode}</strong></span>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                Cerrar Ventana
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
