'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user, token } = useAuth();
  const router = useRouter();
  const [hasRedirected, setHasRedirected] = useState(false);

  console.log('ProtectedRoute: Auth state:', { 
    isAuthenticated, 
    isLoading, 
    hasUser: !!user, 
    hasToken: !!token,
    hasRedirected 
  });

  useEffect(() => {
    // Only redirect if we're sure the user is not authenticated and not loading
    if (!isLoading && !isAuthenticated && !hasRedirected) {
      console.log('ProtectedRoute: User not authenticated, redirecting to login');
      setHasRedirected(true);
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router, hasRedirected]);

  // Show loading while auth is being determined
  if (isLoading) {
    console.log('ProtectedRoute: Showing loading state');
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (!isAuthenticated) {
    console.log('ProtectedRoute: User not authenticated, not rendering children');
    return null;
  }

  console.log('ProtectedRoute: User authenticated, rendering children');
  return <>{children}</>;
}
