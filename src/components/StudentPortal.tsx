import React, { useState, useEffect } from 'react';
import { User, CourseData, ScheduleOption, SelectedCourseSchedule, EnrollmentVoucher } from '../types';
import { COURSES_DATA } from '../data/coursesData';
import { ScheduleModal } from './ScheduleModal';
import { EnrollmentVoucherModal } from './EnrollmentVoucherModal';
import { SuccessAlertModal } from './SuccessAlertModal';
import {
  getStoredSelectedSchedules,
  saveStoredSelectedSchedules,
  getStoredProcessedEnrollment,
  saveStoredProcessedEnrollment,
  clearStoredProcessedEnrollment,
  StoredEnrollment,
} from '../data/enrollmentStorage';
import {
  BookOpen,
  CheckCircle,
  Plus,
  Trash2,
  RefreshCw,
  Clock,
  Award,
  Calendar,
  Layers,
  Sparkles,
  Info,
  Check,
  FileText,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentPortalProps {
  student: User;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({ student }) => {
  const [courses] = useState<CourseData[]>(COURSES_DATA);
  
  // Load initial states from LocalStorage
  const [selectedSchedules, setSelectedSchedules] = useState<SelectedCourseSchedule[]>(() =>
    getStoredSelectedSchedules()
  );
  
  const [processedEnrollment, setProcessedEnrollment] = useState<StoredEnrollment | null>(() =>
    getStoredProcessedEnrollment()
  );

  // Modal states
  const [activeCourseForModal, setActiveCourseForModal] = useState<CourseData | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  // Success alert modal state
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Voucher modal state
  const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Sync to localStorage on selectedSchedules change
  useEffect(() => {
    saveStoredSelectedSchedules(selectedSchedules);
    // If all courses removed by student, clear processed enrollment if applicable
    if (selectedSchedules.length === 0 && processedEnrollment) {
      clearStoredProcessedEnrollment(student.code);
      setProcessedEnrollment(null);
    }
  }, [selectedSchedules, processedEnrollment, student.code]);

  // Listen for storage changes from other components/tabs
  useEffect(() => {
    const handleStorageChange = () => {
      setSelectedSchedules(getStoredSelectedSchedules());
      setProcessedEnrollment(getStoredProcessedEnrollment());
    };
    window.addEventListener('faraday-storage-change', handleStorageChange);
    return () => window.removeEventListener('faraday-storage-change', handleStorageChange);
  }, []);

  // Dynamic calculations
  const totalChosenCourses = selectedSchedules.length;
  const totalCredits = selectedSchedules.reduce((sum, item) => {
    const course = courses.find((c) => c.id === item.courseId);
    return sum + (course ? course.credits : 0);
  }, 0);

  // Open schedule modal for a course
  const handleOpenScheduleModal = (course: CourseData) => {
    setActiveCourseForModal(course);
    setIsScheduleModalOpen(true);
  };

  // Select a schedule option for the current active course
  const handleSelectSchedule = (schedule: ScheduleOption) => {
    if (!activeCourseForModal) return;
    const targetCourseId = activeCourseForModal.id;

    setSelectedSchedules((prev) => {
      const filtered = prev.filter((item) => item.courseId !== targetCourseId);
      const updated = [...filtered, { courseId: targetCourseId, schedule }];
      
      saveStoredSelectedSchedules(updated);

      const currentProcessed = getStoredProcessedEnrollment();
      if (currentProcessed) {
        const chosenItems = updated.map((item) => {
          const course = courses.find((c) => c.id === item.courseId)!;
          return { course, schedule: item.schedule };
        });
        const updatedCredits = updated.reduce((sum, item) => {
          const course = courses.find((c) => c.id === item.courseId);
          return sum + (course ? course.credits : 0);
        }, 0);

        const updatedEnrollment: StoredEnrollment = {
          ...currentProcessed,
          selectedSchedules: chosenItems,
          totalCredits: updatedCredits,
        };
        saveStoredProcessedEnrollment(updatedEnrollment);
        setProcessedEnrollment(updatedEnrollment);
      }

      return updated;
    });
  };

  // Remove selection for a course
  const handleRemoveCourse = (courseId: string) => {
    setSelectedSchedules((prev) => {
      const updated = prev.filter((item) => item.courseId !== courseId);
      saveStoredSelectedSchedules(updated);

      const currentProcessed = getStoredProcessedEnrollment();
      if (currentProcessed) {
        if (updated.length === 0) {
          clearStoredProcessedEnrollment(student.code);
          setProcessedEnrollment(null);
        } else {
          const chosenItems = updated.map((item) => {
            const course = courses.find((c) => c.id === item.courseId)!;
            return { course, schedule: item.schedule };
          });
          const updatedCredits = updated.reduce((sum, item) => {
            const course = courses.find((c) => c.id === item.courseId);
            return sum + (course ? course.credits : 0);
          }, 0);

          const updatedEnrollment: StoredEnrollment = {
            ...currentProcessed,
            selectedSchedules: chosenItems,
            totalCredits: updatedCredits,
          };
          saveStoredProcessedEnrollment(updatedEnrollment);
          setProcessedEnrollment(updatedEnrollment);
        }
      }

      return updated;
    });
  };

  // Process enrollment handler
  const handleProcessEnrollment = () => {
    if (selectedSchedules.length === 0) {
      alert('Selecciona al menos un curso para continuar con tu matrícula.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const chosenItems = selectedSchedules.map((item) => {
        const course = courses.find((c) => c.id === item.courseId)!;
        return { course, schedule: item.schedule };
      });

      const now = new Date();
      const dateStr = now.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const timeStr = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
      const fullIssuedStr = now.toLocaleDateString('es-PE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      const newEnrollment: StoredEnrollment = {
        id: `FAR-${Date.now().toString().slice(-6)}`,
        studentCode: student.code,
        studentName: student.name,
        career: student.career || 'Ingeniería de Sistemas de Información',
        semester: '2026-II',
        date: dateStr,
        time: timeStr,
        issuedAt: fullIssuedStr,
        selectedSchedules: chosenItems,
        totalCredits: totalCredits,
        status: 'Matriculado',
        transactionCode: `TRX-${Math.floor(100000 + Math.random() * 900000)}`,
      };

      saveStoredProcessedEnrollment(newEnrollment);
      setProcessedEnrollment(newEnrollment);
      setIsProcessing(false);
      setIsSuccessModalOpen(true);
    }, 800);
  };

  // Convert StoredEnrollment to EnrollmentVoucher for the voucher modal
  const voucherData: EnrollmentVoucher | null = processedEnrollment
    ? {
        id: processedEnrollment.id,
        studentCode: processedEnrollment.studentCode,
        studentName: processedEnrollment.studentName,
        career: processedEnrollment.career,
        semester: processedEnrollment.semester,
        issuedAt: processedEnrollment.issuedAt,
        selectedSchedules: processedEnrollment.selectedSchedules,
        totalCredits: processedEnrollment.totalCredits,
        status: 'Confirmada',
        transactionCode: processedEnrollment.transactionCode,
      }
    : null;

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-slate-50 font-['Poppins',sans-serif] p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* TARJETA DE BIENVENIDA */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left Welcome Info */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Bienvenida, {student.name}
            </h1>
            {processedEnrollment && (
              <span className="inline-flex items-center space-x-1 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>MATRICULADA</span>
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-600 font-medium">
            <span>Código: <strong className="text-slate-800 font-mono">{student.code}</strong></span>
            <span className="text-slate-300">•</span>
            <span>Ciclo Académico <strong className="text-sky-700 font-bold">2026-II</strong></span>
          </div>
        </div>

        {/* Right Counter Cards & "Ver Constancia Registrada" Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
          
          <div className="grid grid-cols-2 gap-4">
            {/* Tarjeta 1: CURSOS ELEGIDOS */}
            <div className="bg-slate-50 border border-slate-200/90 p-4 sm:p-5 rounded-2xl text-center min-w-[130px] shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                CURSOS ELEGIDOS
              </span>
              <span className="text-3xl font-extrabold text-sky-600 mt-1 block">
                {totalChosenCourses}
              </span>
            </div>

            {/* Tarjeta 2: TOTAL CRÉDITOS */}
            <div className="bg-slate-50 border border-slate-200/90 p-4 sm:p-5 rounded-2xl text-center min-w-[130px] shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                TOTAL CRÉDITOS
              </span>
              <span className="text-3xl font-extrabold text-sky-600 mt-1 block">
                {totalCredits} <span className="text-xs font-semibold text-slate-500">créd.</span>
              </span>
            </div>
          </div>

          {/* BOTÓN VER CONSTANCIA REGISTRADA - Solamente aparece cuando existe matrícula realmente procesada */}
          {processedEnrollment && (
            <motion.button
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              id="btn-ver-constancia"
              onClick={() => setIsVoucherModalOpen(true)}
              className="px-6 py-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer h-full"
            >
              <FileText className="w-5 h-5" />
              <span>Ver Constancia Registrada</span>
            </motion.button>
          )}

        </div>

      </div>

      {/* TABLA PRINCIPAL - ASIGNATURAS DISPONIBLES */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 sm:p-8 space-y-6">
        
        {/* Header of Table */}
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Asignaturas Disponibles para Matrícula
          </h2>
          <p className="text-sm text-slate-500">
            Selecciona el horario y la modalidad para cada uno de los cursos que desees matricular.
          </p>
        </div>

        {/* Dynamic Feedback Banner */}
        {totalChosenCourses === 0 ? (
          <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center space-x-3 text-sm">
            <Info className="w-5 h-5 text-slate-500 shrink-0" />
            <span className="font-semibold">
              Selecciona al menos un curso para continuar con tu matrícula.
            </span>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-sky-800 flex items-center space-x-3 text-sm">
            <Check className="w-5 h-5 text-sky-600 shrink-0 stroke-[2.5]" />
            <span className="font-medium">
              Has seleccionado <strong className="font-bold">{totalChosenCourses} {totalChosenCourses === 1 ? 'curso' : 'cursos'}</strong>. Puedes continuar con el proceso de matrícula o seguir agregando más asignaturas.
            </span>
          </div>
        )}

        {/* Table Container */}
        <div className="overflow-x-auto border border-slate-200/90 rounded-2xl shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100/80 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-4 px-5">Curso</th>
                <th className="py-4 px-5 text-center">Horas Semanales</th>
                <th className="py-4 px-5 text-center">Créditos</th>
                <th className="py-4 px-5 text-center">Ciclo</th>
                <th className="py-4 px-5 text-center">Tipo</th>
                <th className="py-4 px-5 text-center">Estado / Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {courses.map((course) => {
                const selectedEntry = selectedSchedules.find((item) => item.courseId === course.id);
                const isSelected = !!selectedEntry;

                return (
                  <tr
                    key={course.id}
                    className={`transition-colors hover:bg-slate-50/70 ${
                      isSelected ? 'bg-sky-50/30' : ''
                    }`}
                  >
                    {/* Columna Curso & Resumen de Horario */}
                    <td className="py-4 px-5 space-y-1">
                      <div className="font-bold text-slate-900 text-base">
                        {course.name}
                      </div>

                      {/* Resumen de Horario cuando está seleccionado */}
                      {isSelected && selectedEntry && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-1 flex flex-wrap items-center gap-2 text-xs"
                        >
                          <span className="px-2.5 py-1 bg-sky-100 text-sky-800 font-mono font-bold rounded-md">
                            Sec. {selectedEntry.schedule.section}
                          </span>
                          <span className="font-semibold text-slate-700">
                            {selectedEntry.schedule.timeSlot}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
                            {selectedEntry.schedule.modality}
                          </span>
                        </motion.div>
                      )}
                    </td>

                    {/* Columna Horas Semanales */}
                    <td className="py-4 px-5 text-center font-semibold text-slate-700">
                      {course.weeklyHours}
                    </td>

                    {/* Columna Créditos */}
                    <td className="py-4 px-5 text-center font-bold text-sky-700">
                      {course.credits}
                    </td>

                    {/* Columna Ciclo */}
                    <td className="py-4 px-5 text-center font-semibold text-slate-700">
                      {course.cycle}
                    </td>

                    {/* Columna Tipo */}
                    <td className="py-4 px-5 text-center">
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200">
                        {course.type}
                      </span>
                    </td>

                    {/* Columna Estado / Acciones */}
                    <td className="py-4 px-5 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        {isSelected ? (
                          <>
                            {/* Botón Quitar */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveCourse(course.id);
                              }}
                              className="px-4 py-2 bg-slate-200 hover:bg-red-50 hover:text-red-700 text-slate-700 font-semibold text-xs rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Quitar</span>
                            </button>

                            {/* Botón Cambiar */}
                            <button
                              onClick={() => handleOpenScheduleModal(course)}
                              className="px-4 py-2 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-semibold text-xs rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>Cambiar</span>
                            </button>
                          </>
                        ) : (
                          /* Botón azul Seleccionar */
                          <button
                            onClick={() => handleOpenScheduleModal(course)}
                            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center space-x-1.5 cursor-pointer"
                          >
                            <Plus className="w-4 h-4 stroke-[2.5]" />
                            <span>Seleccionar</span>
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Botón grande azul: Procesar Matrícula */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            {totalChosenCourses === 0
              ? 'Debes elegir al menos una asignatura para habilitar la matrícula.'
              : 'Puedes confirmar tu selección de horarios en cualquier momento.'}
          </p>

          <button
            id="btn-procesar-matricula"
            onClick={handleProcessEnrollment}
            disabled={isProcessing || totalChosenCourses === 0}
            className={`w-full sm:w-auto px-8 py-4 font-bold text-base rounded-2xl transition-all flex items-center justify-center space-x-2 ${
              totalChosenCourses === 0
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                : 'bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white shadow-lg shadow-sky-600/25 cursor-pointer'
            }`}
          >
            {isProcessing ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                <span>Procesar Matrícula</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* MODAL FLOTANTE DE SELECCIÓN DE HORARIOS */}
      <ScheduleModal
        course={activeCourseForModal}
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSelectSchedule={handleSelectSchedule}
        currentSchedule={
          activeCourseForModal
            ? selectedSchedules.find((item) => item.courseId === activeCourseForModal.id)?.schedule
            : null
        }
      />

      {/* MODAL DE ALERTA ELEGANTE: MATRÍCULA REALIZADA CORRECTAMENTE */}
      <SuccessAlertModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        onViewVoucher={() => setIsVoucherModalOpen(true)}
      />

      {/* COMPROBANTE DE MATRÍCULA MODAL */}
      <EnrollmentVoucherModal
        voucher={voucherData}
        isOpen={isVoucherModalOpen}
        onClose={() => setIsVoucherModalOpen(false)}
      />

    </div>
  );
};
