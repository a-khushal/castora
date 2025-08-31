'use client';

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { useSession, signOut } from '@/lib/auth-client'

export function AppBar() {
  const { data: session, isPending } = useSession();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign-out error:', error);
    }
  };

  if (isPending) {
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
          {session && session.user ? (
            <Button 
              onClick={handleSignOut}
              variant="outline" 
              className='hover: cursor-pointer'
            >
              Sign Out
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