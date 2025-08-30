'use client';

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { useState, useEffect } from 'react'

interface Session {
  data?: {
    user?: {
      name?: string;
      email?: string;
    };
  };
}

export function AppBar() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSigningOut, setIsSigningOut] = useState(false);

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

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      const response = await fetch('/api/auth/sign-out', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        window.location.href = '/';
      } else {
        console.error('Sign-out failed');
      }
    } catch (error) {
      console.error('Sign-out error:', error);
    } finally {
      setIsSigningOut(false);
    }
  };

  if (isLoading) {
    return (
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-14 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link href="/" className="text-xl font-bold">
              Castora
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-14 items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link href="/" className="text-xl font-bold">
            Castora
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          {session && session.data ? (
            <Button 
              onClick={handleSignOut}
              disabled={isSigningOut}
              variant="outline" 
              className='hover: cursor-pointer'
            >
              {isSigningOut ? 'Signing out...' : 'Sign Out'}
            </Button>
          ) : (
            <Link href="/signin">
              <Button className='hover: cursor-pointer'>Sign In</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
} 