'use client';

import React, { useState } from 'react';
import LandingPage from '@/components/LandingPage';
import LoginPage from '@/components/LoginPage';
import RegisterPage from '@/components/RegisterPage';
import Dashboard from '@/components/Dashboard';

type Page = 'landing' | 'login' | 'register' | 'dashboard';

interface User {
  username: string;
  email?: string;
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<User | null>(null);

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  return (
    <main className="min-h-screen">
      {currentPage === 'landing' && <LandingPage onNavigate={navigateToPage} />}
      {currentPage === 'login' && <LoginPage onNavigate={navigateToPage} onLogin={handleLogin} />}
      {currentPage === 'register' && <RegisterPage onNavigate={navigateToPage} onLogin={handleLogin} />}
      {currentPage === 'dashboard' && <Dashboard user={user} onLogout={handleLogout} />}
    </main>
  );
}