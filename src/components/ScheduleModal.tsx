import React, { useState, useEffect } from 'react';
import { CourseData, ScheduleOption } from '../types';
import { SCHEDULE_OPTIONS } from '../data/coursesData';
import { X, UserCheck, Clock, Award, Layers, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ScheduleModalProps {
  course: CourseData | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectSchedule: (schedule: ScheduleOption) => void;
  currentSchedule?: ScheduleOption | null;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  course,
  isOpen,
  onClose,
  onSelectSchedule,
  currentSchedule,
}) => {
  const [activeTab, setActiveTab] = useState<'Mañana' | 'Noche' | 'Virtual 24/7'>('Mañana');

  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // If current schedule exists, set tab accordingly on modal open
  useEffect(() => {
    if (currentSchedule) {
      setActiveTab(currentSchedule.tab);
    } else {
      setActiveTab('Mañana');
    }
  }, [currentSchedule, isOpen]);

  if (!isOpen || !course) return null;

  const currentOption = SCHEDULE_OPTIONS.find((opt) => opt.tab === activeTab);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl my-6 border border-slate-100 overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            title="Cerrar modal (ESC)"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Top Title & Info Bar */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pr-10">
              
              {/* Left Details */}
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 text-xs font-bold rounded-full uppercase tracking-wider">
                  SELECCIÓN DE HORARIOS Y MODALIDAD
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {course.name}
                </h2>
                <div className="flex items-center space-x-2 text-slate-600 text-sm">
                  <UserCheck className="w-4 h-4 text-sky-600" />
                  <span>Docente principal: <strong className="text-slate-800 font-semibold">{course.teacher}</strong></span>
                </div>
              </div>

              {/* Right 4 Small Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
                <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-2xl text-center min-w-[100px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">TIPO</span>
                  <span className="text-sm font-extrabold text-sky-700 mt-0.5 block">{course.type}</span>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-2xl text-center min-w-[100px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">HORAS SEMANALES</span>
                  <span className="text-sm font-extrabold text-slate-800 mt-0.5 block">{course.weeklyHours}</span>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-2xl text-center min-w-[100px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CRÉDITOS</span>
                  <span className="text-sm font-extrabold text-sky-700 mt-0.5 block">{course.credits}</span>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 p-3 rounded-2xl text-center min-w-[100px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CICLO</span>
                  <span className="text-sm font-extrabold text-slate-800 mt-0.5 block">{course.cycle}</span>
                </div>
              </div>

            </div>

            {/* Pestañas de Horario */}
            <div className="border-b border-slate-200 flex space-x-8 pt-2">
              {(['Mañana', 'Noche', 'Virtual 24/7'] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 font-semibold text-sm transition-all relative cursor-pointer ${
                      isActive ? 'text-sky-600 font-bold' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <span>{tab}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600 rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tabla de Horario para la Pestaña Activa */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="py-3.5 px-5">Sección</th>
                      <th className="py-3.5 px-5">Horario</th>
                      <th className="py-3.5 px-5">Docente</th>
                      <th className="py-3.5 px-5">Modalidad</th>
                      <th className="py-3.5 px-5 text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {currentOption && (
                      <tr className="hover:bg-sky-50/40 transition-colors">
                        <td className="py-4 px-5 font-mono font-bold text-sky-700 text-sm">
                          Sec. {currentOption.section}
                        </td>
                        <td className="py-4 px-5 font-semibold text-slate-800">
                          {currentOption.timeSlot}
                        </td>
                        <td className="py-4 px-5 text-slate-700 font-medium">
                          {currentOption.teacher}
                        </td>
                        <td className="py-4 px-5">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            currentOption.modality.includes('Zoom')
                              ? 'bg-sky-100 text-sky-800 border border-sky-200'
                              : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          }`}>
                            {currentOption.modality}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-center">
                          <button
                            onClick={() => {
                              onSelectSchedule(currentOption);
                              onClose();
                            }}
                            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center justify-center space-x-1.5 mx-auto cursor-pointer"
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span>Seleccionar</span>
                          </button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
