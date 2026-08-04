import React, { useState } from 'react';
import { User } from '../types';
import { ALUMNA_USER, DOCENTE_USER } from '../data/mockData';
import { HelpModal } from './HelpModal';
import { AlertCircle, User as UserIcon, Lock, GraduationCap, Check, Eye, EyeOff } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      const trimmedUser = username.trim().toLowerCase();

      // Check Alumna Credentials: U23242981 / u23242981 and password Monica1$
      if (
        (trimmedUser === 'u23242981' || trimmedUser === ALUMNA_USER.code.toLowerCase()) &&
        password === 'Monica1$'
      ) {
        setIsLoading(false);
        onLoginSuccess(ALUMNA_USER);
        return;
      }

      // Check Docente Credentials: A21220405 / a21220405 and password Henry1504
      if (
        (trimmedUser === 'a21220405' || trimmedUser === DOCENTE_USER.code.toLowerCase()) &&
        password === 'Henry1504'
      ) {
        setIsLoading(false);
        onLoginSuccess(DOCENTE_USER);
        return;
      }

      // If invalid credentials:
      setIsLoading(false);
      setErrorMessage('Usuario o contraseña incorrectos.');
    }, 300);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-['Poppins',sans-serif]">
      {/* Container Card */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        
        {/* COLUMNA IZQUIERDA - Fotografía ilustrativa & Mensajes */}
        <div className="lg:col-span-6 relative bg-slate-900 min-h-[380px] lg:min-h-[640px] flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
          {/* Main Photo Background */}
          <img
            src="/src/assets/images/student_campus_walk_1785824058206.jpg"
            alt="Estudiante universitaria en Faraday"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-85 transition-scale duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          
          {/* Modern Gradient Overlay for Text Legibility (No Purple!) */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-sky-900/30" />

          {/* Top Badge */}
          <div className="relative z-10 flex items-center space-x-2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full w-fit shadow-md border border-white/20">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-800 tracking-wide uppercase">
              Proceso de Matrícula 2026-II
            </span>
          </div>

          {/* Bottom Overlay Info Card */}
          <div className="relative z-10 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-white/10 text-white space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              Tu futuro académico empieza aquí
            </h2>
            <p className="text-slate-200 text-sm leading-relaxed font-light">
              Selecciona tus asignaturas, ajusta tus horarios y confirma tu matrícula en segundos con la plataforma Faraday + Matrícula.
            </p>
          </div>
        </div>

        {/* COLUMNA DERECHA - Formulario de Inicio de Sesión */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
          <div className="w-full max-w-md mx-auto my-auto space-y-8">
            
            {/* Logo Textual Header */}
            <div className="space-y-1">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/20">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Faraday <span className="text-sky-600 font-extrabold">+ Matrícula</span>
                </h1>
              </div>
              <p className="text-xs font-semibold text-sky-600 tracking-wider uppercase pt-1">
                Portal Oficial de Matrícula Académica
              </p>
            </div>

            {/* Greeting */}
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-900">¡Hola!</h2>
              <p className="text-slate-500 text-sm">
                Ingresa tus datos para iniciar sesión.
              </p>
            </div>

            {/* Error Alert */}
            {errorMessage && (
              <div
                id="login-error-alert"
                className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start space-x-3 text-sm animate-shake"
              >
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="font-medium">{errorMessage}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Campo Usuario */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="username-input">
                  Usuario
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <UserIcon className="w-5 h-5" />
                  </div>
                  <input
                    id="username-input"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ingresa tu código de usuario"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Campo Contraseña */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="password-input">
                  Contraseña
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    id="password-input"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    className="w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 transition-all placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Checkbox Recordar mis datos */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${
                        rememberMe
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : 'bg-slate-50 border-slate-300 hover:border-sky-500'
                      }`}
                    >
                      {rememberMe && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 select-none">Recordar mis datos</span>
                </label>
              </div>

              {/* Botón grande azul */}
              <button
                id="login-submit-btn"
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-6 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-base rounded-xl shadow-lg shadow-sky-600/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2 cursor-pointer"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>Iniciar sesión</span>
                )}
              </button>
            </form>

            {/* Enlace ¿Necesitas ayuda? */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsHelpOpen(true)}
                className="text-sm font-medium text-sky-600 hover:text-sky-700 hover:underline transition-colors"
              >
                ¿Necesitas ayuda?
              </button>
            </div>
          </div>

          {/* Footer note */}
          <div className="text-center text-xs text-slate-400 pt-6">
            © 2026 Institución Educativa Faraday. Todos los derechos reservados.
          </div>
        </div>
      </div>

      {/* Modal de ayuda */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
};
