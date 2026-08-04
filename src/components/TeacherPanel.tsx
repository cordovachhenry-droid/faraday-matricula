import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { getStoredAllEnrollments, StoredEnrollment } from '../data/enrollmentStorage';
import { TeacherDetailModal } from './TeacherDetailModal';
import {
  Users,
  BookOpen,
  CheckCircle,
  Search,
  Filter,
  Calendar,
  Clock,
  Eye,
  RefreshCw,
  Layers,
  FileSpreadsheet,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

interface TeacherPanelProps {
  teacher: User;
}

export const TeacherPanel: React.FC<TeacherPanelProps> = ({ teacher }) => {
  const [enrollments, setEnrollments] = useState<StoredEnrollment[]>(() => getStoredAllEnrollments());

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [modalityFilter, setModalityFilter] = useState('all');

  // Modal State for detail view
  const [selectedEnrollmentForDetail, setSelectedEnrollmentForDetail] = useState<StoredEnrollment | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Sync enrollments from storage
  const syncEnrollments = () => {
    setEnrollments(getStoredAllEnrollments());
  };

  useEffect(() => {
    syncEnrollments();
    const handleStorageChange = () => syncEnrollments();
    window.addEventListener('faraday-storage-change', handleStorageChange);
    return () => window.removeEventListener('faraday-storage-change', handleStorageChange);
  }, []);

  // Today's Date formatted
  const todayFormatted = new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  // Calculate KPI Dashboard metrics
  const totalUniqueStudents = new Set(enrollments.map((e) => e.studentCode)).size;
  const totalCoursesEnrolled = enrollments.reduce((sum, e) => sum + e.selectedSchedules.length, 0);
  const totalProcessedEnrollments = enrollments.length;

  // Flatten table rows: Expand each course of each processed enrollment into a row for complete detail
  interface EnrollmentRowItem {
    enrollmentId: string;
    studentCode: string;
    studentName: string;
    courseName: string;
    section: string;
    timeSlot: string;
    modality: string;
    teacher: string;
    status: string;
    date: string;
    time: string;
    fullEnrollment: StoredEnrollment;
  }

  const allTableRows: EnrollmentRowItem[] = [];
  enrollments.forEach((e) => {
    e.selectedSchedules.forEach((item) => {
      allTableRows.push({
        enrollmentId: e.id,
        studentCode: e.studentCode,
        studentName: e.studentName,
        courseName: item.course.name,
        section: item.schedule.section,
        timeSlot: item.schedule.timeSlot,
        modality: item.schedule.modality,
        teacher: 'Henry Cordova',
        status: e.status,
        date: e.date,
        time: e.time,
        fullEnrollment: e,
      });
    });
  });

  // Unique lists for dropdown filters
  const uniqueCourseNames = Array.from(new Set(allTableRows.map((r) => r.courseName)));
  const uniqueModalities = Array.from(new Set(allTableRows.map((r) => r.modality)));

  // Filtered Rows based on Search & Select dropdowns
  const filteredRows = allTableRows.filter((row) => {
    const matchesSearch =
      row.studentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.courseName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || row.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesCourse = courseFilter === 'all' || row.courseName === courseFilter;
    const matchesModality = modalityFilter === 'all' || row.modality === modalityFilter;

    return matchesSearch && matchesStatus && matchesCourse && matchesModality;
  });

  const handleOpenDetail = (enrollment: StoredEnrollment) => {
    setSelectedEnrollmentForDetail(enrollment);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-slate-50 font-['Poppins',sans-serif] p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* TARJETA / DASHBOARD DE BIENVENIDA DEL DOCENTE */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 sm:p-8 space-y-6">
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 text-xs font-bold rounded-full uppercase tracking-wider">
              PANEL ADMINISTRATIVO DOCENTE
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Bienvenido, Prof. {teacher.name}
            </h1>
            <p className="text-sm text-slate-500">
              Gestión y supervisión de matrículas académicas registradas para el semestre 2026-II.
            </p>
          </div>

          <button
            onClick={syncEnrollments}
            className="flex items-center space-x-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
            <span>Actualizar datos</span>
          </button>
        </div>

        {/* 4 TARJETAS INFORMATIVAS DEL DASHBOARD */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Tarjeta 1: Alumnos Matriculados */}
          <div className="bg-slate-50 border border-slate-200/90 p-5 rounded-2xl space-y-2 shadow-2xs">
            <div className="flex items-center justify-between text-sky-600">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Alumnos Matriculados
              </span>
              <Users className="w-5 h-5" />
            </div>
            <span className="text-3xl font-extrabold text-slate-900 block">
              {totalUniqueStudents}
            </span>
            <p className="text-[11px] text-slate-400">Estudiantes registrados</p>
          </div>

          {/* Tarjeta 2: Cursos Registrados */}
          <div className="bg-slate-50 border border-slate-200/90 p-5 rounded-2xl space-y-2 shadow-2xs">
            <div className="flex items-center justify-between text-sky-600">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Cursos Registrados
              </span>
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-3xl font-extrabold text-slate-900 block">
              {totalCoursesEnrolled}
            </span>
            <p className="text-[11px] text-slate-400">Asignaturas seleccionadas</p>
          </div>

          {/* Tarjeta 3: Matrículas Procesadas */}
          <div className="bg-slate-50 border border-slate-200/90 p-5 rounded-2xl space-y-2 shadow-2xs">
            <div className="flex items-center justify-between text-emerald-600">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Matrículas Procesadas
              </span>
              <CheckCircle className="w-5 h-5" />
            </div>
            <span className="text-3xl font-extrabold text-emerald-600 block">
              {totalProcessedEnrollments}
            </span>
            <p className="text-[11px] text-slate-400">Constancias confirmadas</p>
          </div>

          {/* Tarjeta 4: Fecha Actual */}
          <div className="bg-slate-50 border border-slate-200/90 p-5 rounded-2xl space-y-2 shadow-2xs">
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Fecha Actual
              </span>
              <Calendar className="w-5 h-5 text-sky-600" />
            </div>
            <span className="text-xl font-extrabold text-slate-800 block pt-1">
              {todayFormatted}
            </span>
            <p className="text-[11px] text-slate-400">Sistema en tiempo real</p>
          </div>

        </div>

      </div>

      {/* TABLA PRINCIPAL: MATRÍCULAS REGISTRADAS */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 sm:p-8 space-y-6">
        
        {/* Table Header & Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Matrículas Registradas
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Listado completo de asignaturas y horarios registrados por las alumnas.
            </p>
          </div>
          <span className="px-3 py-1 bg-sky-50 text-sky-700 text-xs font-bold rounded-full border border-sky-200 w-fit">
            Total Registros: {filteredRows.length}
          </span>
        </div>

        {/* CONTROLES DE BÚSQUEDA Y FILTROS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          
          {/* BUSCADOR */}
          <div className="md:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por código, alumno o curso..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* FILTRO: CURSO */}
          <div className="md:col-span-3">
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="w-full py-2.5 px-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 cursor-pointer"
            >
              <option value="all">Todos los Cursos</option>
              {uniqueCourseNames.map((cName) => (
                <option key={cName} value={cName}>
                  {cName}
                </option>
              ))}
            </select>
          </div>

          {/* FILTRO: MODALIDAD */}
          <div className="md:col-span-2">
            <select
              value={modalityFilter}
              onChange={(e) => setModalityFilter(e.target.value)}
              className="w-full py-2.5 px-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 cursor-pointer"
            >
              <option value="all">Todas Modalidades</option>
              {uniqueModalities.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* FILTRO: ESTADO */}
          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full py-2.5 px-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 cursor-pointer"
            >
              <option value="all">Todos Estados</option>
              <option value="Matriculado">Matriculado</option>
            </select>
          </div>

        </div>

        {/* TABLA PRINCIPAL */}
        <div className="overflow-x-auto border border-slate-200/90 rounded-2xl shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-4 px-4">Código</th>
                <th className="py-4 px-4">Alumno</th>
                <th className="py-4 px-4">Curso</th>
                <th className="py-4 px-4 text-center">Sección</th>
                <th className="py-4 px-4">Horario</th>
                <th className="py-4 px-4">Modalidad</th>
                <th className="py-4 px-4">Docente</th>
                <th className="py-4 px-4 text-center">Estado</th>
                <th className="py-4 px-4">Fecha</th>
                <th className="py-4 px-4">Hora</th>
                <th className="py-4 px-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-slate-500">
                    <div className="max-w-md mx-auto space-y-2">
                      <Info className="w-8 h-8 text-slate-400 mx-auto" />
                      <p className="font-semibold text-slate-700 text-sm">
                        No hay matrículas registradas.
                      </p>
                      <p className="text-xs text-slate-400">
                        Las matrículas procesadas por las alumnas en el portal aparecerán automáticamente en esta tabla.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredRows.map((row, idx) => (
                  <tr key={`${row.enrollmentId}-${idx}`} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Código del Alumno */}
                    <td className="py-4 px-4 font-mono font-bold text-sky-700">
                      {row.studentCode}
                    </td>

                    {/* Nombre del Alumno */}
                    <td className="py-4 px-4 font-bold text-slate-900">
                      {row.studentName}
                    </td>

                    {/* Curso */}
                    <td className="py-4 px-4 font-semibold text-slate-800">
                      {row.courseName}
                    </td>

                    {/* Sección */}
                    <td className="py-4 px-4 text-center font-mono font-bold text-slate-700">
                      Sec. {row.section}
                    </td>

                    {/* Horario */}
                    <td className="py-4 px-4 text-slate-700 font-medium">
                      {row.timeSlot}
                    </td>

                    {/* Modalidad */}
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                        {row.modality}
                      </span>
                    </td>

                    {/* Docente */}
                    <td className="py-4 px-4 text-slate-700 font-medium">
                      {row.teacher}
                    </td>

                    {/* Estado */}
                    <td className="py-4 px-4 text-center">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                        {row.status}
                      </span>
                    </td>

                    {/* Fecha */}
                    <td className="py-4 px-4 text-slate-600 font-mono text-xs">
                      {row.date}
                    </td>

                    {/* Hora */}
                    <td className="py-4 px-4 text-slate-600 font-mono text-xs">
                      {row.time}
                    </td>

                    {/* Acciones: Botón Ver Detalle */}
                    <td className="py-4 px-4 text-center">
                      <button
                        onClick={() => handleOpenDetail(row.fullEnrollment)}
                        className="px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center space-x-1 mx-auto cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Ver Detalle</span>
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* MODAL ELEGANTE: VER DETALLE */}
      <TeacherDetailModal
        enrollment={selectedEnrollmentForDetail}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
      />

    </div>
  );
};
