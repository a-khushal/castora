'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

interface Session {
  data?: {
    user?: {
      name?: string;
      email?: string;
    };
  };
}

export default function Home() {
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
          <h1 className="text-4xl font-bold">Welcome to Castora</h1>
          <p className="text-lg">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">Welcome to Castora</h1>
        
        {session && session.data ? (
          <div className="space-y-4">
            <p className="text-lg">Welcome back, {session.data.user?.name}!</p>
            <p className="text-muted-foreground">Email: {session.data.user?.email}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-lg">Please sign in to continue</p>
            <Link href="/signin">
              <Button>Sign In</Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
