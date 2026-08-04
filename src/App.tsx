/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User } from './types';
import { Login } from './components/Login';
import { Navbar } from './components/Navbar';
import { StudentPortal } from './components/StudentPortal';
import { TeacherPanel } from './components/TeacherPanel';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <Login onLoginSuccess={(user) => setCurrentUser(user)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-['Poppins',sans-serif]">
      <Navbar user={currentUser} onLogout={handleLogout} />
      <main>
        {currentUser.role === 'alumna' ? (
          <StudentPortal student={currentUser} />
        ) : (
          <TeacherPanel teacher={currentUser} />
        )}
      </main>
    </div>
  );
}
