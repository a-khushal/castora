"use server"

import axios from 'axios';
import { redirect } from 'next/navigation';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

export async function signInWithGoogle() {
  try {
    const response = await axios.post(`${BASE_URL}/api/auth/sign-in/social`, {
      provider: 'google',
      callbackURL: '/dashboard',
      errorCallbackURL: '/auth/error',
      newUserCallbackURL: '/welcome',
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.data?.url) {
      redirect(response.data.url);
    }
  } catch (error) {
    console.error('Sign-in error:', error);
    throw new Error('Failed to sign in with Google');
  }
}

export async function signOut() {
  try {
    await axios.post(`${BASE_URL}/api/auth/sign-out`, {}, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    redirect('/');
  } catch (error) {
    console.error('Sign-out error:', error);
    throw new Error('Failed to sign out');
  }
}

export async function getSession() {
  try {
    const response = await axios.get(`${BASE_URL}/api/auth/session`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Get session error:', error);
    return null;
  }
} 