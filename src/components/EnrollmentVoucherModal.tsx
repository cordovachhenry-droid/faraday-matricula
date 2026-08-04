import React from 'react';
import { EnrollmentVoucher } from '../types';
import { X, Printer, CheckCircle, GraduationCap, ShieldCheck, QrCode, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface EnrollmentVoucherModalProps {
  voucher: EnrollmentVoucher | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EnrollmentVoucherModal: React.FC<EnrollmentVoucherModalProps> = ({
  voucher,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !voucher) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full my-8 border border-slate-200 overflow-hidden flex flex-col"
      >
        {/* Top Control Bar (Non-printable) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-3">
            <FileText className="w-5 h-5 text-sky-400" />
            <h3 className="font-semibold text-sm">Ficha Oficial de Matrícula Académica</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Printable Voucher Content */}
        <div className="p-8 sm:p-10 bg-white text-slate-800 space-y-8" id="printable-voucher">
          
          {/* Institution Header */}
          <div className="flex items-start justify-between border-b-2 border-sky-600 pb-6">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-md">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  INSTITUCIÓN EDUCATIVA SUPERIOR FARADAY
                </h1>
                <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider">
                  Dirección de Registro & Control Académico
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Constancia Digital de Matrícula Regular — Semestre {voucher.semester}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="inline-flex items-center space-x-1 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200 text-xs font-bold">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>{voucher.status.toUpperCase()}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 font-mono">
                CÓDIGO TRX: {voucher.transactionCode}
              </p>
            </div>
          </div>

          {/* Student & Term Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs">
            <div>
              <span className="text-slate-500 font-medium block">Estudiante:</span>
              <span className="font-bold text-slate-900 text-sm">{voucher.studentName}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Código Institucional:</span>
              <span className="font-bold text-sky-700 text-sm font-mono">{voucher.studentCode}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Carrera / Programa:</span>
              <span className="font-semibold text-slate-800">{voucher.career}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Período Académico:</span>
              <span className="font-semibold text-slate-800">{voucher.semester}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Fecha de Emisión:</span>
              <span className="font-semibold text-slate-800">{voucher.issuedAt}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Total de Créditos:</span>
              <span className="font-bold text-sky-700 text-sm">{voucher.totalCredits} Créditos</span>
            </div>
          </div>

          {/* Table of Enrolled Courses */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <span>Asignaturas Registradas ({voucher.selectedSchedules.length})</span>
            </h4>
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4">Código</th>
                    <th className="py-3.5 px-4">Asignatura</th>
                    <th className="py-3.5 px-4 text-center">Sec.</th>
                    <th className="py-3.5 px-4 text-center">Créd.</th>
                    <th className="py-3.5 px-4">Docente</th>
                    <th className="py-3.5 px-4">Horario & Modalidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {voucher.selectedSchedules.map(({ course, schedule }) => (
                    <tr key={course.id} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-4 font-mono font-semibold text-sky-700">{course.code}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">{course.name}</td>
                      <td className="py-3.5 px-4 text-center font-mono">Sec. {schedule.section}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-slate-800">{course.credits}</td>
                      <td className="py-3.5 px-4 text-slate-600">{schedule.teacher}</td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <div className="font-medium text-slate-800">{schedule.timeSlot}</div>
                        <div className="text-[10px] text-sky-700 font-semibold">{schedule.modality}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-sky-50 font-bold text-slate-900 border-t border-sky-100">
                  <tr>
                    <td colSpan={3} className="py-3 px-4 text-right">TOTAL CRÉDITOS REGISTRADOS:</td>
                    <td className="py-3 px-4 text-center text-sky-700 text-sm">{voucher.totalCredits}</td>
                    <td colSpan={2} className="py-3 px-4 text-slate-500 font-normal text-right">
                      Matrícula Procesada Exitosamente
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Verification Stamps & Footer */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl border border-slate-300 flex items-center justify-center text-slate-400">
                <QrCode className="w-12 h-12" />
              </div>
              <div className="text-[11px] text-slate-500 space-y-0.5">
                <p className="font-bold text-slate-700">Verificación Electrónica QR</p>
                <p>Documento firmado digitalmente por Secretaría Académica.</p>
                <p className="text-[10px] text-slate-400 font-mono">HASH: {voucher.id}-FARADAY-VERIFIED</p>
              </div>
            </div>

            <div className="text-center sm:text-right border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6">
              <div className="inline-block border-b border-slate-400 px-8 pb-1 mb-1">
                <ShieldCheck className="w-5 h-5 text-sky-600 mx-auto mb-1" />
                <span className="text-xs font-bold text-slate-800">Sistema Faraday + Matrícula</span>
              </div>
              <p className="text-[10px] text-slate-400">Firma Digital Autorizada</p>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};
