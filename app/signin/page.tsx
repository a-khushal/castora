'use client';

import { Button } from '@/components/ui/button';
import { FcGoogle } from 'react-icons/fc';
import { signIn } from '@/lib/auth-client';

export default function SignInPage() {
  const handleGoogleSignIn = async () => {
    try {
      await signIn.social({
        provider: 'google',
        callbackURL: '/dashboard',
        errorCallbackURL: '/auth/error',
        newUserCallbackURL: '/welcome',
      });
    } catch (error) {
      console.error('Sign-in error:', error);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Sign in to Castora</h2>
        </div>
        
        <div className="space-y-6">
          <Button 
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-2 py-6 text-base"
            variant="outline"
          >
            <FcGoogle className="w-6 h-6" />
            Continue with Google
          </Button>
        </div>
      </div>
    </main>
  );
}
