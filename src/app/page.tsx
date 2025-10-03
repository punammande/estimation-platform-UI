'use client';

import LandingPage from '@/components/LandingPage';

export default function Home() {
  const handleNavigate = (page: 'login' | 'register' | 'dashboard') => {
    const authAppUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL;
    if (page === 'login' || page === 'register') {
      // Redirect to React auth app
      window.location.href = `${authAppUrl}/${page}`;
    } else if (page === 'dashboard') {
      // Check if user is authenticated
      const token = localStorage.getItem('authToken');
      if (token) {
        window.location.href = '/dashboard';
      } else {
        window.location.href = `${authAppUrl}/login`;
      }
    }
  };

  return (
    <main className="min-h-screen">
      <LandingPage onNavigate={handleNavigate} />
    </main>
  );
}