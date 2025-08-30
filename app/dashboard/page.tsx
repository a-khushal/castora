'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Session {
  data?: {
    user?: {
      name?: string;
      email?: string;
    };
  };
}

export default function DashboardPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await fetch('/api/auth/session');
        if (response.ok) {
          const data = await response.json();
          setSession(data);
        }
      } catch (error) {
        console.error('Failed to fetch session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSession();
  }, []);

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-lg">Loading...</p>
        </div>
      </main>
    );
  }

  if (!session || !session.data) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-lg">You need to sign in to access the dashboard.</p>
          <Link href="/signin">
            <Button>Sign In</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <div className="space-y-4">
          <p className="text-lg">Welcome to your dashboard, {session.data.user?.name}!</p>
          <p className="text-muted-foreground">Email: {session.data.user?.email}</p>
          <p className="text-lg">You are now signed in and can access protected content.</p>
        </div>
        <Link href="/">
          <Button variant="outline">Go Home</Button>
        </Link>
      </div>
    </main>
  );
} 