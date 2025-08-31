'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useSession } from '@/lib/auth-client';

export default function Home() {
  const { data: session, isPending } = useSession();

  if (isPending) {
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
        
        {session && session.user ? (
          <div className="space-y-4">
            <p className="text-lg">Welcome back, {session.user.name}!</p>
            <p className="text-muted-foreground">Email: {session.user.email}</p>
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
