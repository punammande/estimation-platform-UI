'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState('Authenticating...');

  useEffect(() => {
    const handleAuth = async () => {
      const token = searchParams.get('token');
      const email = searchParams.get('email');
    //   alert("beam"+token)
      const authAppUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL;
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      
      if (!token) {
        setStatus('No authentication token found');
        setTimeout(() => {
          window.location.href = `${authAppUrl}/login`;
        }, 2000);
        return;
      }

       try {
        const response = await fetch(`${apiUrl}/auth/me`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        const data = await response.json();
        console.log("beamres",response);
        console.log("beam user",data.user_info.username);

        if (response.ok && data.authenticated) {
          // Store token and user data
          console.log("beam response",response);
          localStorage.setItem('authToken', token);
        //   localStorage.setItem('user', JSON.stringify(data.user_info.username));
           
           localStorage.setItem("user", JSON.stringify({ email: email }));

          
          setStatus('Success! Redirecting to dashboard...');
          
          // Redirect to dashboard
          setTimeout(() => {
            router.push('/dashboard');
          }, 1000);
        } else {
          setStatus('Invalid token. Redirecting to login...');
          setTimeout(() => {
            window.location.href = `${authAppUrl}/login`;
          }, 2000);
        }
      } catch (error) {
        console.error('Auth error:', error);
        setStatus('Authentication error. Redirecting to login...');
        setTimeout(() => {
          window.location.href = `${authAppUrl}/login`;
        }, 2000);
      }
    };

    handleAuth();
  }, [searchParams, router]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
      <div className="text-2xl font-semibold text-gray-900 mb-4">
        {status}
      </div>
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
    </div>
  );
}