'use client';

import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function AuthTestPage() {
  const { user, token, isAuthenticated, isLoading, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Debug Page</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <strong>Is Loading:</strong> {isLoading ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Is Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Has User:</strong> {user ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>Has Token:</strong> {token ? 'Yes' : 'No'}
            </div>
            {user && (
              <div>
                <strong>User Info:</strong>
                <pre className="bg-gray-100 p-2 rounded mt-2">
                  {JSON.stringify(user, null, 2)}
                </pre>
              </div>
            )}
            {token && (
              <div>
                <strong>Token (first 50 chars):</strong>
                <pre className="bg-gray-100 p-2 rounded mt-2">
                  {token.substring(0, 50)}...
                </pre>
              </div>
            )}
            <div>
              <strong>LocalStorage Auth Token:</strong> {typeof window !== 'undefined' ? localStorage.getItem('auth_token')?.substring(0, 50) + '...' : 'N/A'}
            </div>
            <div>
              <strong>LocalStorage User:</strong> {typeof window !== 'undefined' ? localStorage.getItem('user')?.substring(0, 100) + '...' : 'N/A'}
            </div>
            <div className="flex gap-2">
              <Button onClick={logout} variant="destructive">
                Logout
              </Button>
              <Button onClick={() => window.location.href = '/dashboard'}>
                Go to Dashboard
              </Button>
              <Button onClick={() => window.location.href = '/auth/login'} variant="outline">
                Go to Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
