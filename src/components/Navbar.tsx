import React from 'react';
import { User } from '../types';
import { User as UserIcon, LogOut, GraduationCap, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const isDocente = user.role === 'docente';

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs font-['Poppins',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* PARTE SUPERIOR IZQUIERDA: Logo + Subtítulo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/20">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-slate-900 text-xl tracking-tight leading-tight">Faraday</span>
              <span className="font-extrabold text-sky-600 text-xl tracking-tight leading-tight">+ Matrícula</span>
            </div>
            <p className="text-xs font-semibold text-slate-500">
              {isDocente ? 'Portal Administrativo' : 'Portal Oficial de Matrícula Académica'}
            </p>
          </div>
        </div>

        {/* PARTE SUPERIOR DERECHA: Tarjeta con ícono, nombre, etiqueta azul, código y botón cerrar sesión */}
        <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200/90 px-4 py-2 rounded-2xl shadow-xs">
          
          {/* Ícono */}
          <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
            {isDocente ? <ShieldCheck className="w-5 h-5" /> : <UserIcon className="w-5 h-5" />}
          </div>

          {/* Nombre, etiqueta azul y código */}
          <div className="text-left">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold text-slate-900 leading-tight">{user.name}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-600 text-white font-extrabold uppercase tracking-wider">
                {isDocente ? 'DOCENTE' : 'ALUMNA'}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Código: <span className="font-mono font-bold text-slate-700">{user.code}</span>
            </p>
          </div>

          {/* Separador vertical */}
          <div className="h-7 w-px bg-slate-200 mx-1" />

          {/* Botón Cerrar sesión */}
          <button
            onClick={onLogout}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition-all shadow-2xs hover:border-slate-300 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-slate-500" />
            <span>Cerrar sesión</span>
          </button>
        </div>

      </div>
    </header>
  );
};
