'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

interface ExtendedUser {
  role?: string;
  isBlocked?: boolean;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return; // Still loading

    if (!session) {
      router.push('/auth/login');
      return;
    }

    // Check if user is blocked
    if ((session.user as ExtendedUser)?.isBlocked) {
      router.push('/auth/login?error=blocked');
      return;
    }

    // Check if user is admin and redirect to dashboard
    if ((session.user as ExtendedUser)?.role === 'admin') {
      const currentPath = window.location.pathname;
      if (currentPath !== '/dashboard') {
        router.push('/dashboard');
        return;
      }
    }
  }, [session, status, router]);

  // Show loading spinner while checking authentication
  if (status === 'loading') {
    return (
      <div className='min-h-screen bg-prprimary flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <p className='text-white'>Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (!session) {
    return null;
  }

  // Don't render if user is blocked
  if ((session.user as ExtendedUser)?.isBlocked) {
    return null;
  }

  // Render children if authenticated
  return <>{children}</>;
}
